package com.app.auto_team_generator.room.entity;

import jakarta.persistence.CollectionTable;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.Table;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "rooms")
public class Room {

    @Id
    @GeneratedValue
    private java.util.UUID id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false, unique = true)
    private String joinCode;

    @Column(nullable = false)
    private int maxParticipants;

    @Enumerated(EnumType.STRING)
    private RoomStatus status = RoomStatus.OPEN;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "room_participants", joinColumns = @JoinColumn(name = "room_id"))
    @Column(name = "participant_name")
    private List<String> participants = new ArrayList<>();

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "room_teams", joinColumns = @JoinColumn(name = "room_id"))
    @Column(name = "team_definition")
    private List<String> teamDefinitions = new ArrayList<>();

    @Column(nullable = false)
    private Instant createdAt = Instant.now();

    public Room() {
    }

    public Room(String name, String joinCode, int maxParticipants) {
        this.name = name;
        this.joinCode = joinCode;
        this.maxParticipants = maxParticipants;
        this.status = RoomStatus.OPEN;
        this.createdAt = Instant.now();
    }

    public java.util.UUID getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getJoinCode() {
        return joinCode;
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

    public List<String> getTeamDefinitions() {
        return teamDefinitions;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public void addParticipant(String nickname) {
        this.participants.add(nickname);
    }

    public void setStatus(RoomStatus status) {
        this.status = status;
    }

    public void setTeamDefinitions(List<String> teamDefinitions) {
        this.teamDefinitions = teamDefinitions;
    }
}
