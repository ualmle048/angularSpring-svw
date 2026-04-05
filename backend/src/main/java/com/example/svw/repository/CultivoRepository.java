package com.example.svw.repository;

import com.example.svw.controller.CultivoController.EstacionResumenDTO;
import com.example.svw.entity.Cultivo;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.rest.core.annotation.RepositoryRestResource;

@RepositoryRestResource(path = "cultivos", collectionResourceRel = "cultivos")
public interface CultivoRepository extends JpaRepository<Cultivo, Long> {
	List<Cultivo> findByNombreContainingIgnoreCase(String nombre);

	@Query("""
		select new com.example.svw.controller.CultivoController$EstacionResumenDTO(e.nombre, count(c))
		from Cultivo c join c.estacion e
		group by e.nombre
		order by count(c) desc
		""")
	List<EstacionResumenDTO> obtenerResumenPorEstacion();
}
