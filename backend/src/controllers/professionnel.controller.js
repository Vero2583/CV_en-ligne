import { getAllProf, createProf, getProfById, updateProfById, deleteByData  } from "../models/professionnel.model.js";
import {profSchema} from "../validations/professionnel.validation.js"


// récuperer le professionnel

export const getProf = async (req, res) => {
    try {
       
        const contact = await getProf();
        res.json(contact)

    } catch (error) {
        console.error("Erreur de la recuperation du professionnel dans le model", error.message)
        res.status(500).json({message: "erreur serveur lors de la recuperation du professionnel"})
    }
}

// creation du professionnel

export const create = async (req, res) => {
    try {
        
        const {titre, competences, experiences_professionnelles, diplomes, langues} = req.body
        
        
        // validation du professionnel
        
        const {error} = profSchema.validate({titre, competences, experiences_professionnelles, diplomes, langues})
        if (error) {
            return res.status(400).json({message: error.details[0].message})
        }

        await createContact({titre, competences, experiences_professionnelles, diplomes, langues})
        res.status(201).json({message: "professionnel crée avec succés"})

    } catch (error) {
        console.error("erreur lors de la creation du professionnel dans model", error.message)
        res.stattus(500).json({message: "erreur serveur lors de la creation du contact"})
    }
}

