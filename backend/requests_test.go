package main

import (
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

func postRequest(body string) *httptest.ResponseRecorder {
	request := httptest.NewRequest(http.MethodPost, "/api/requests", strings.NewReader(body))
	recorder := httptest.NewRecorder()
	requestsHandler(recorder, request)
	return recorder
}

func decide(path string, body string) *httptest.ResponseRecorder {
	request := httptest.NewRequest(http.MethodPatch, path, strings.NewReader(body))
	recorder := httptest.NewRecorder()
	requestDecisionHandler(recorder, request)
	return recorder
}

func TestCreateRequestRejectsUnknownPlot(t *testing.T) {
	recorder := postRequest(`{"plotId":"nope","type":"Boundary survey","applicant":"Test"}`)
	if recorder.Code != http.StatusBadRequest {
		t.Errorf("expected 400, got %d", recorder.Code)
	}
}

func TestCreateRequestAddsPendingRequestFirst(t *testing.T) {
	recorder := postRequest(`{"plotId":"87","type":"Boundary survey","applicant":"Test Applicant"}`)
	if recorder.Code != http.StatusCreated {
		t.Fatalf("expected 201, got %d", recorder.Code)
	}
	if requests[0].Applicant != "Test Applicant" || requests[0].Status != "Pending" {
		t.Errorf("new request not stored correctly: %+v", requests[0])
	}
}

func TestDecisionRejectsBadStatus(t *testing.T) {
	recorder := decide("/api/requests/1", `{"status":"Maybe"}`)
	if recorder.Code != http.StatusBadRequest {
		t.Errorf("expected 400, got %d", recorder.Code)
	}
}

func TestDecisionUnknownRequest(t *testing.T) {
	recorder := decide("/api/requests/999", `{"status":"Approved"}`)
	if recorder.Code != http.StatusNotFound {
		t.Errorf("expected 404, got %d", recorder.Code)
	}
}

func TestDecisionApprovesOnlyOnce(t *testing.T) {
	first := decide("/api/requests/1", `{"status":"Approved"}`)
	if first.Code != http.StatusOK {
		t.Fatalf("expected 200, got %d", first.Code)
	}
	second := decide("/api/requests/1", `{"status":"Rejected"}`)
	if second.Code != http.StatusConflict {
		t.Errorf("expected 409, got %d", second.Code)
	}
}
