package com.lab7.clientes.controller;

import com.lab7.clientes.model.Cliente;
import com.lab7.clientes.repository.ClienteRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/clientes")
@CrossOrigin
public class ClienteController {

    private final ClienteRepository repo;

    public ClienteController(ClienteRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<Cliente> listar() {
        return repo.findAll();
    }

    @GetMapping("/{id}")
    public Cliente obtener(@PathVariable Long id) {
        return repo.findById(id).orElse(null);
    }

    @PostMapping
    public Cliente crear(@RequestBody Cliente c) {
        return repo.save(c);
    }

    @PutMapping("/{id}")
    public Cliente actualizar(@PathVariable Long id, @RequestBody Cliente datos) {
        return repo.findById(id)
                .map(c -> {
                    c.setNombre(datos.getNombre());
                    c.setCorreo(datos.getCorreo());
                    c.setTelefono(datos.getTelefono());
                    c.setDireccion(datos.getDireccion());
                    return repo.save(c);
                })
                .orElse(null);
    }

    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable Long id) {
        repo.deleteById(id);
    }
}
