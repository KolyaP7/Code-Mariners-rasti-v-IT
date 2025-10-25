package handlers

import (
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"strconv"

	"github.com/go-chi/chi/v5"
)

type TeamMember struct {
	ID   int    `json:"id"`
	Name string `json:"name"`
	Role string `json:"role"`
}

// Статические данные для примера
var users = []TeamMember{
	{ID: 1, Name: "Иван Петров", Role: "Frontend-разработчик"},
	{ID: 2, Name: "Мария Смирнова", Role: "Backend-разработчик"},
	{ID: 3, Name: "Алексей Иванов", Role: "DevOps-инженер"},
	{ID: 4, Name: "Елена Кузнецова", Role: "Тестировщик"},
	{ID: 5, Name: "Дмитрий Волков", Role: "UI/UX-дизайнер"},
	{ID: 6, Name: "Светлана Новикова", Role: "Менеджер проекта"},
}

func GetUsers(w http.ResponseWriter, r *http.Request) {
	log.Println("GetUsers")

	if r.Method != http.MethodGet {
		http.Error(w, "Only GET requests allowed", http.StatusMethodNotAllowed)
		return
	}

	jsonData, err := json.Marshal(users)
	if err == nil {
		log.Println("JSON DATA")
		log.Println(jsonData)
		w.Header().Set("content-type", "application/json")
		fmt.Fprintf(w, "%s", string(jsonData))
		return
	} else {
		http.Error(w, "Error creating JSON", http.StatusInternalServerError)
		return
	}

}

func GetUserByID(w http.ResponseWriter, r *http.Request) {
	id_str := chi.URLParam(r, "id")

	id, err := strconv.Atoi(id_str)
	if err != nil {
		http.Error(w, "Wrong user ID", http.StatusBadRequest)
		return
	}
	for _, member := range users {
		if member.ID == id {
			jsonData, _ := json.Marshal(member)
			w.Header().Set("content-type", "application/json")
			fmt.Fprintf(w, "%s", string(jsonData))
			return
		}
	}
	http.Error(w, "User ID not found", http.StatusNotFound)

}
