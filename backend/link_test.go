package main

import (
	"net/http"
	"testing"
)

func TestApprovalVerifiesPendingPlot(t *testing.T) {
	dataLock.Lock()
	plots = append([]Plot{{ID: "L1", Village: "Wadgaon", Area: "1 acres", Owner: "Link Test", Status: "Pending"}}, plots...)
	requests = append([]Request{{ID: 900, PlotID: "L1", Village: "Wadgaon", Type: "Mutation entry", Applicant: "Link Test", Status: "Pending"}}, requests...)
	dataLock.Unlock()

	recorder := decide("/api/requests/900", `{"status":"Approved"}`)
	if recorder.Code != http.StatusOK {
		t.Fatalf("expected 200, got %d", recorder.Code)
	}

	dataLock.Lock()
	defer dataLock.Unlock()
	for _, plot := range plots {
		if plot.ID == "L1" {
			if plot.Status != "Verified" {
				t.Errorf("expected Verified, got %s", plot.Status)
			}
			return
		}
	}
	t.Error("plot L1 not found")
}
