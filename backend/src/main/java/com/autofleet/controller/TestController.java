// src/main/java/com/yourpackage/controller/TestController.java

package com.autofleet.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import com.autofleet.model.Vehicle;
import com.autofleet.repository.VehicleRepository;

@RestController
public class TestController {

    @Autowired
    private VehicleRepository vehicleRepository;

    @GetMapping("/test-db")
    public List<Vehicle> testDbConnection() {
        return vehicleRepository.findAll();
    }
}
