package com.autofleet.controller;

import com.autofleet.model.Vehicle;
import com.autofleet.repository.VehicleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/vehicles")
@CrossOrigin(origins = "*") // Allows frontend requests
public class VehicleController {

    @Autowired
    private VehicleRepository vehicleRepository;

    @GetMapping
    public List<Vehicle> getAllVehicles() {
        return vehicleRepository.findAll();
    }

    @GetMapping("/available")
    public List<Vehicle> getAvailableVehicles() {
        return vehicleRepository.findByIsAvailable(true);
    }

    @PostMapping
    public Vehicle addVehicle(@RequestBody Vehicle vehicle) {
        return vehicleRepository.save(vehicle);
    }

    @GetMapping("/{id}")
    public Vehicle getVehicleById(@PathVariable Long id) {
    return vehicleRepository.findById(id).orElse(null);}

    @GetMapping("/type/{type}")
public List<Vehicle> getByType(@PathVariable String type) {
    return vehicleRepository.findByTypeIgnoreCase(type);
}

@GetMapping("/category/{category}")
public List<Vehicle> getByCategory(@PathVariable String category) {
    return vehicleRepository.findByCategoryIgnoreCase(category);
}


    @DeleteMapping("/{id}")
    public void deleteVehicle(@PathVariable Long id) {
        vehicleRepository.deleteById(id);
    }
    @PutMapping("/{id}")
public Vehicle updateVehicle(@PathVariable Long id, @RequestBody Vehicle updatedVehicle) {
    return vehicleRepository.findById(id).map(vehicle -> {
        vehicle.setName(updatedVehicle.getName());
        vehicle.setType(updatedVehicle.getType());
        vehicle.setCategory(updatedVehicle.getCategory());
        vehicle.setAvailable(updatedVehicle.isAvailable());
        vehicle.setPricePerDay(updatedVehicle.getPricePerDay());
        vehicle.setImageUrl(updatedVehicle.getImageUrl());
        return vehicleRepository.save(vehicle);
    }).orElseGet(() -> {
        updatedVehicle.setId(id);
        return vehicleRepository.save(updatedVehicle);
    });
}

}
