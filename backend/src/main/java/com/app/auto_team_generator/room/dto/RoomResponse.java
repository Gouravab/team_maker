package com.app.auto_team_generator.room.dto;

import com.app.auto_team_generator.room.entity.RoomStatus;
import java.time.Instant;
import java.util.List;

public class RoomResponse {

    private String joinCode;
    private String name;
    private int maxParticipants;
    private RoomStatus status;
    private List<String> participants;
    private List<TeamDto> teams;
    private Instant createdAt;

    public RoomResponse() {
    }

    public RoomResponse(String joinCode, String name, int maxParticipants,
                        RoomStatus status, List<String> participants,
                        List<TeamDto> teams, Instant createdAt) {
        this.joinCode = joinCode;
        this.name = name;
        this.maxParticipants = maxParticipants;
        this.status = status;
        this.participants = participants;
        this.teams = teams;
        this.createdAt = createdAt;
    }

    public String getJoinCode() {
        return joinCode;
    }

    public String getName() {
        return name;
    }

    public int getMaxParticipants() {
        return maxParticipants;
    }

    public RoomStatus getStatus() {
        return status;
    }

    public List<String> getParticipants() {
        return participants;
    }

    public List<TeamDto> getTeams() {
        return teams;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public void setJoinCode(String joinCode) {
        this.joinCode = joinCode;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setMaxParticipants(int maxParticipants) {
        this.maxParticipants = maxParticipants;
    }

    public void setStatus(RoomStatus status) {
        this.status = status;
    }

    public void setParticipants(List<String> participants) {
        this.participants = participants;
    }

    public void setTeams(List<TeamDto> teams) {
        this.teams = teams;
    }

    public void setCreatedAt(Instant createdAt) {
        this.createdAt = createdAt;
    }
}
