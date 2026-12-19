package main

import (
	"encoding/json"
	"net/http"
	"strings"
	"sync"
	"time"
)

type Request struct {
	ID        int    `json:"id"`
	PlotID    string `json:"plotId"`
	Village   string `json:"village"`
	Type      string `json:"type"`
	Applicant string `json:"applicant"`
	Status    string `json:"status"`
	Date      string `json:"date"`
}

type NewRequest struct {
	PlotID    string `json:"plotId"`
	Type      string `json:"type"`
	Applicant string `json:"applicant"`
}

var requestTypes = []string{"Ownership transfer", "Boundary survey", "Land use change", "Mutation entry"}

var (
	requestsLock  sync.Mutex
	nextRequestID = 6
)

var requests = []Request{
	{ID: 1, PlotID: "112/A", Village: "Wadgaon", Type: "Ownership transfer", Applicant: "Ramesh Jadhav", Status: "Pending", Date: "2026-12-10"},
	{ID: 2, PlotID: "87", Village: "Kasegaon", Type: "Boundary survey", Applicant: "Sunita Shinde", Status: "Approved", Date: "2026-12-08"},
	{ID: 3, PlotID: "230", Village: "Nimgaon", Type: "Land use change", Applicant: "Lata Pawar", Status: "Pending", Date: "2026-12-12"},
	{ID: 4, PlotID: "45/B", Village: "Wadgaon", Type: "Mutation entry", Applicant: "Dattatray More", Status: "Pending", Date: "2026-12-14"},
	{ID: 5, PlotID: "56/C", Village: "Pimpalgaon", Type: "Land use change", Applicant: "Vijay Kale", Status: "Rejected", Date: "2026-12-05"},
}

func findPlot(id string) (Plot, bool) {
	plotsLock.Lock()
	defer plotsLock.Unlock()
	for _, plot := range plots {
		if plot.ID == id {
			return plot, true
		}
	}
	return Plot{}, false
}

func validRequestType(name string) bool {
	for _, item := range requestTypes {
		if item == name {
			return true
		}
	}
	return false
}

func requestsHandler(w http.ResponseWriter, r *http.Request) {
	switch r.Method {
	case http.MethodGet:
		requestsLock.Lock()
		defer requestsLock.Unlock()
		writeJSON(w, requests)
	case http.MethodPost:
		createRequest(w, r)
	default:
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
	}
}

func createRequest(w http.ResponseWriter, r *http.Request) {
	r.Body = http.MaxBytesReader(w, r.Body, 1<<20)

	var input NewRequest
	if err := json.NewDecoder(r.Body).Decode(&input); err != nil {
		http.Error(w, "invalid JSON", http.StatusBadRequest)
		return
	}

	input.Applicant = strings.TrimSpace(input.Applicant)
	plot, found := findPlot(input.PlotID)
	if input.Applicant == "" || !found || !validRequestType(input.Type) {
		http.Error(w, "plotId, type and applicant are required", http.StatusBadRequest)
		return
	}

	requestsLock.Lock()
	defer requestsLock.Unlock()

	request := Request{
		ID:        nextRequestID,
		PlotID:    plot.ID,
		Village:   plot.Village,
		Type:      input.Type,
		Applicant: input.Applicant,
		Status:    "Pending",
		Date:      time.Now().Format("2006-01-02"),
	}
	nextRequestID++
	requests = append([]Request{request}, requests...)

	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusCreated)
	json.NewEncoder(w).Encode(request)
}
