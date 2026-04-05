package com.example.svw.entity;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "cultivos")
public class Cultivo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "estacion_id", nullable = false)
    @JsonIgnore
    private Estacion estacion;

    @Column(nullable = false)
    private String nombre;

    @Column(nullable = false)
    private String semilla;

    @JsonProperty("tiempo_crecimiento")
    @Column(name = "tiempo_crecimiento", nullable = false)
    private String tiempoCrecimiento;

    @JsonProperty("precio_venta")
    @Column(name = "precio_venta", nullable = false)
    private String precioVenta;

    public Cultivo() {
    }

    public Cultivo(Estacion estacion, String nombre, String semilla, String tiempoCrecimiento, String precioVenta) {
        this.estacion = estacion;
        this.nombre = nombre;
        this.semilla = semilla;
        this.tiempoCrecimiento = tiempoCrecimiento;
        this.precioVenta = precioVenta;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Estacion getEstacion() {
        return estacion;
    }

    public void setEstacion(Estacion estacion) {
        this.estacion = estacion;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getSemilla() {
        return semilla;
    }

    public void setSemilla(String semilla) {
        this.semilla = semilla;
    }

    public String getTiempoCrecimiento() {
        return tiempoCrecimiento;
    }

    public void setTiempoCrecimiento(String tiempoCrecimiento) {
        this.tiempoCrecimiento = tiempoCrecimiento;
    }

    public String getPrecioVenta() {
        return precioVenta;
    }

    public void setPrecioVenta(String precioVenta) {
        this.precioVenta = precioVenta;
    }

    @JsonProperty("estacion")
    public String getEstacionNombre() {
        return estacion != null ? estacion.getNombre() : null;
    }

}
