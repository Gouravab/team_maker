package com.app.auto_team_generator.room.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

public class CreateRoomRequest {

    @NotBlank(message = "Room name is required")
    private String name;

    @Min(value = 2, message = "Minimum 2 participants")
    @Max(value = 20, message = "Maximum 20 participants")
    private int maxParticipants = 8;

    public String getName() {
        return name;
    }

    public int getMaxParticipants() {
        return maxParticipants;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setMaxParticipants(int maxParticipants) {
        this.maxParticipants = maxParticipants;
    }
}
