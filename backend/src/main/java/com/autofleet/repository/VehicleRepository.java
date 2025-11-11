package com.autofleet.repository;

import com.autofleet.model.Vehicle;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface VehicleRepository extends JpaRepository<Vehicle, Long> {
    List<Vehicle> findByType(String type);
    List<Vehicle> findByCategory(String category);
    List<Vehicle> findByIsAvailable(boolean isAvailable);
    List<Vehicle> findByTypeIgnoreCase(String type);
List<Vehicle> findByCategoryIgnoreCase(String category);

}
