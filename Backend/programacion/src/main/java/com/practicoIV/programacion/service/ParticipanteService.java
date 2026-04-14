package com.practicoIV.programacion.service;

import com.practicoIV.programacion.model.Participante;
import com.practicoIV.programacion.repository.ParticipanteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ParticipanteService {

    @Autowired
    private ParticipanteRepository repository;

    // GET - obtener todos
    public List<Participante> obtenerTodos() {
        return repository.findAll();
    }

    // POST - guardar participante
    public Participante guardar(Participante participante) {
        return repository.save(participante);
    }

    // DELETE - eliminar por ID
    public void eliminar(Long id) {
        repository.deleteById(id);
    }
}