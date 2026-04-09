import axios from 'axios';

const baseUrl = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: baseUrl,
  headers: {
    'Content-Type': 'application/json'
  }
});

export function createRoom(body) {
  return api.post('/rooms', body).then((response) => response.data);
}

export function joinRoom(joinCode, body) {
  return api.post(`/rooms/${joinCode}/join`, body).then((response) => response.data);
}

export function fetchRoom(joinCode) {
  return api.get(`/rooms/${joinCode}`).then((response) => response.data);
}

export function generateTeams(joinCode, teamCount = 2) {
  return api.post(`/rooms/${joinCode}/teams?teamCount=${teamCount}`).then((response) => response.data);
}
