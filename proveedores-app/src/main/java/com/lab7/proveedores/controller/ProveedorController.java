package com.lab7.proveedores.controller;

import com.lab7.proveedores.model.Proveedor;
import com.lab7.proveedores.repository.ProveedorRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/proveedores")
@CrossOrigin
public class ProveedorController {

    private final ProveedorRepository repo;

    public ProveedorController(ProveedorRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<Proveedor> listar() {
        return repo.findAll();
    }

    @GetMapping("/{id}")
    public Proveedor obtener(@PathVariable Long id) {
        return repo.findById(id).orElse(null);
    }

    @PostMapping
    public Proveedor crear(@RequestBody Proveedor p) {
        return repo.save(p);
    }

    @PutMapping("/{id}")
    public Proveedor actualizar(@PathVariable Long id, @RequestBody Proveedor datos) {
        return repo.findById(id)
                .map(p -> {
                    p.setNombre(datos.getNombre());
                    p.setContacto(datos.getContacto());
                    p.setTelefono(datos.getTelefono());
                    p.setDireccion(datos.getDireccion());
                    p.setRuc(datos.getRuc());
                    return repo.save(p);
                })
                .orElse(null);
    }

    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable Long id) {
        repo.deleteById(id);
    }
}
