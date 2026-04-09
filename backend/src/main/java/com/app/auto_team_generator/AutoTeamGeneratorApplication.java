package com.app.auto_team_generator;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class AutoTeamGeneratorApplication {

    public static void main(String[] args) {
        SpringApplication.run(AutoTeamGeneratorApplication.class, args);
    }

}
