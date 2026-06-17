package com.foodflow;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
@MapperScan("com.foodflow.mapper")
public class FoodFlowApplication {
    public static void main(String[] args) {
        SpringApplication.run(FoodFlowApplication.class, args);
    }
}
