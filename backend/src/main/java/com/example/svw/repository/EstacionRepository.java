package com.example.svw.repository;

import com.example.svw.entity.Estacion;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.rest.core.annotation.RepositoryRestResource;

@RepositoryRestResource(path = "estaciones", collectionResourceRel = "estaciones")
public interface EstacionRepository extends JpaRepository<Estacion, Long> {
    Optional<Estacion> findByNombreIgnoreCase(String nombre);
}
