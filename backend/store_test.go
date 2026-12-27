package main

import (
	"os"
	"path/filepath"
	"testing"
)

func TestMain(m *testing.M) {
	dataFile = ""
	os.Exit(m.Run())
}

func TestSaveAndLoadRoundTrip(t *testing.T) {
	dataLock.Lock()
	savedPlots, savedRequests := plots, requests
	dataLock.Unlock()

	defer func() {
		dataLock.Lock()
		plots, requests = savedPlots, savedRequests
		dataLock.Unlock()
		dataFile = ""
	}()

	dataFile = filepath.Join(t.TempDir(), "data.json")

	dataLock.Lock()
	plots = []Plot{{ID: "T9", Village: "Wadgaon", Area: "1 acres", Owner: "Round Trip", Status: "Pending"}}
	err := saveData()
	plots = nil
	dataLock.Unlock()
	if err != nil {
		t.Fatal(err)
	}

	loadData()

	dataLock.Lock()
	defer dataLock.Unlock()
	if len(plots) != 1 || plots[0].Owner != "Round Trip" {
		t.Errorf("data was not restored: %+v", plots)
	}
}
