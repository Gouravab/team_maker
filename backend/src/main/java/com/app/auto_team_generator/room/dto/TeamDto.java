package com.app.auto_team_generator.room.dto;

import java.util.List;

public class TeamDto {

    private String name;
    private List<String> members;

    public TeamDto() {
    }

    public TeamDto(String name, List<String> members) {
        this.name = name;
        this.members = members;
    }

    public String getName() {
        return name;
    }

    public List<String> getMembers() {
        return members;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setMembers(List<String> members) {
        this.members = members;
    }
}
