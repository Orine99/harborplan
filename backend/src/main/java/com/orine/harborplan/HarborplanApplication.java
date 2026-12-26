package com.orine.harborplan;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.ConfigurationPropertiesScan;

@SpringBootApplication
@ConfigurationPropertiesScan
public class HarborplanApplication {

	public static void main(String[] args) {
		SpringApplication.run(HarborplanApplication.class, args);
	}

}
