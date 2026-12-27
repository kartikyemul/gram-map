package main

import (
	"encoding/json"
	"errors"
	"log"
	"os"
	"path/filepath"
	"sync"
)

// dataFile is where plots and requests are saved. An empty value turns saving off.
var dataFile = "data/grammap.json"

// dataLock protects plots, requests and their id counters.
var dataLock sync.Mutex

type snapshot struct {
	Plots         []Plot    `json:"plots"`
	Requests      []Request `json:"requests"`
	NextPlotID    int       `json:"nextPlotId"`
	NextRequestID int       `json:"nextRequestId"`
}

// saveData writes the current data to disk. The caller must hold dataLock.
func saveData() error {
	if dataFile == "" {
		return nil
	}

	data, err := json.MarshalIndent(snapshot{plots, requests, nextPlotID, nextRequestID}, "", "  ")
	if err != nil {
		return err
	}
	if err := os.MkdirAll(filepath.Dir(dataFile), 0o755); err != nil {
		return err
	}

	temp := dataFile + ".tmp"
	if err := os.WriteFile(temp, data, 0o644); err != nil {
		return err
	}
	return os.Rename(temp, dataFile)
}

// persist saves the data and logs a failure. The caller must hold dataLock.
func persist() {
	if err := saveData(); err != nil {
		log.Println("could not save data:", err)
	}
}

// loadData restores saved data. On the first run it keeps the built-in sample data.
func loadData() {
	if dataFile == "" {
		return
	}

	data, err := os.ReadFile(dataFile)
	if errors.Is(err, os.ErrNotExist) {
		return
	}
	if err != nil {
		log.Println("could not read data file:", err)
		return
	}

	var saved snapshot
	if err := json.Unmarshal(data, &saved); err != nil {
		log.Println("data file is invalid, using sample data:", err)
		return
	}

	dataLock.Lock()
	defer dataLock.Unlock()
	if saved.Plots != nil {
		plots = saved.Plots
	}
	if saved.Requests != nil {
		requests = saved.Requests
	}
	if saved.NextPlotID > 0 {
		nextPlotID = saved.NextPlotID
	}
	if saved.NextRequestID > 0 {
		nextRequestID = saved.NextRequestID
	}
}
