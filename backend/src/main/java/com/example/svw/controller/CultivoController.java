package com.example.svw.controller;

import com.example.svw.entity.Cultivo;
import com.example.svw.repository.CultivoRepository;
import java.util.List;
import java.util.Optional;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/cultivos")
@CrossOrigin(origins = "*")
public class CultivoController {

	private final CultivoRepository cultivoRepository;

	public CultivoController(CultivoRepository cultivoRepository) {
		this.cultivoRepository = cultivoRepository;
	}

	@GetMapping
	public List<Cultivo> obtenerTodos() {
		return cultivoRepository.findAll();
	}

	@GetMapping("/{id}")
	public ResponseEntity<Cultivo> obtenerPorId(@PathVariable Long id) {
		Optional<Cultivo> cultivo = cultivoRepository.findById(id);
		return cultivo.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
	}

	@GetMapping("/buscar")
	public List<Cultivo> buscarPorNombre(@RequestParam String nombre) {
		return cultivoRepository.findByNombreContainingIgnoreCase(nombre);
	}

	@GetMapping("/resumen-estaciones")
	public List<EstacionResumenDTO> resumenPorEstacion() {
		return cultivoRepository.obtenerResumenPorEstacion();
	}

	public static record EstacionResumenDTO(String estacion, Long totalCultivos) {
	}
}
