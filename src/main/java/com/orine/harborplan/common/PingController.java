package com.orine.harborplan.common;

import java.time.Instant;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1")
public class PingController {

    @GetMapping("/ping")
    public PingResponse ping(){
        return new PingResponse( "HarborPlan API is running" , Instant.now());
    }


    public record PingResponse(String message , Instant timestamp){}

}
