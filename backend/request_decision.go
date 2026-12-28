package main

import (
	"encoding/json"
	"net/http"
	"strconv"
	"strings"
)

type Decision struct {
	Status string `json:"status"`
}

func requestDecisionHandler(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPatch {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}

	id, err := strconv.Atoi(strings.TrimPrefix(r.URL.Path, "/api/requests/"))
	if err != nil {
		http.Error(w, "invalid request id", http.StatusBadRequest)
		return
	}

	r.Body = http.MaxBytesReader(w, r.Body, 1<<20)
	var input Decision
	if err := json.NewDecoder(r.Body).Decode(&input); err != nil {
		http.Error(w, "invalid JSON", http.StatusBadRequest)
		return
	}
	if input.Status != "Approved" && input.Status != "Rejected" {
		http.Error(w, "status must be Approved or Rejected", http.StatusBadRequest)
		return
	}

	dataLock.Lock()
	defer dataLock.Unlock()

	for i := range requests {
		if requests[i].ID == id {
			if requests[i].Status != "Pending" {
				http.Error(w, "request already decided", http.StatusConflict)
				return
			}
			requests[i].Status = input.Status
			if input.Status == "Approved" {
				verifyPendingPlot(requests[i].PlotID)
			}
			persist()
			writeJSON(w, requests[i])
			return
		}
	}

	http.Error(w, "request not found", http.StatusNotFound)
}

// verifyPendingPlot marks a pending plot as verified once a request for it is approved.
// The caller must hold dataLock.
func verifyPendingPlot(id string) {
	for i := range plots {
		if plots[i].ID == id && plots[i].Status == "Pending" {
			plots[i].Status = "Verified"
		}
	}
}
