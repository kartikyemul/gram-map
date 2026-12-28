package main

import (
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

func patchPlot(path string, body string) *httptest.ResponseRecorder {
	request := httptest.NewRequest(http.MethodPatch, path, strings.NewReader(body))
	recorder := httptest.NewRecorder()
	plotStatusHandler(recorder, request)
	return recorder
}

func TestPlotStatusRejectsBadStatus(t *testing.T) {
	recorder := patchPlot("/api/plots/87", `{"status":"Lost"}`)
	if recorder.Code != http.StatusBadRequest {
		t.Errorf("expected 400, got %d", recorder.Code)
	}
}

func TestPlotStatusUnknownPlot(t *testing.T) {
	recorder := patchPlot("/api/plots/zzz", `{"status":"Verified"}`)
	if recorder.Code != http.StatusNotFound {
		t.Errorf("expected 404, got %d", recorder.Code)
	}
}

func TestPlotStatusUpdatesPlotWithSlashInId(t *testing.T) {
	recorder := patchPlot("/api/plots/45/B", `{"status":"Disputed"}`)
	if recorder.Code != http.StatusOK {
		t.Fatalf("expected 200, got %d", recorder.Code)
	}

	dataLock.Lock()
	defer dataLock.Unlock()
	for _, plot := range plots {
		if plot.ID == "45/B" && plot.Status != "Disputed" {
			t.Errorf("plot 45/B status is %s", plot.Status)
		}
	}
}
