package com.practicoIV.programacion.controller;

import com.practicoIV.programacion.model.Participante;
import com.practicoIV.programacion.service.ParticipanteService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/participantes")
@CrossOrigin(origins = "*") // para conectar con React
public class ParticipanteController {

    @Autowired
    private ParticipanteService service;

    // 1. GET /participantes
    @GetMapping
    public List<Participante> obtenerTodos() {
        return service.obtenerTodos();
    }

    // 2. POST /participantes
    @PostMapping
    public Participante crear(@RequestBody Participante participante) {
        return service.guardar(participante);
    }

    // 3. DELETE /participantes/{id}
    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable Long id) {
        service.eliminar(id);
    }
}

