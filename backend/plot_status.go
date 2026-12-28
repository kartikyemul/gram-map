package main

import (
	"encoding/json"
	"net/http"
	"strings"
)

func validPlotStatus(status string) bool {
	return status == "Verified" || status == "Pending" || status == "Disputed"
}

// plotStatusHandler handles PATCH /api/plots/{id}. Plot ids can contain a slash, such as 112/A.
func plotStatusHandler(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPatch {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}

	id := strings.TrimPrefix(r.URL.Path, "/api/plots/")
	if id == "" {
		http.Error(w, "missing plot id", http.StatusBadRequest)
		return
	}

	r.Body = http.MaxBytesReader(w, r.Body, 1<<20)
	var input Decision
	if err := json.NewDecoder(r.Body).Decode(&input); err != nil {
		http.Error(w, "invalid JSON", http.StatusBadRequest)
		return
	}
	if !validPlotStatus(input.Status) {
		http.Error(w, "status must be Verified, Pending or Disputed", http.StatusBadRequest)
		return
	}

	dataLock.Lock()
	defer dataLock.Unlock()

	for i := range plots {
		if plots[i].ID == id {
			plots[i].Status = input.Status
			persist()
			writeJSON(w, plots[i])
			return
		}
	}

	http.Error(w, "plot not found", http.StatusNotFound)
}
