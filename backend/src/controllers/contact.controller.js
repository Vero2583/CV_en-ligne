import { getAllContact, createContact, getContactById, updateContactById, deleteByData } from "../models/contact.model.js";
import {contactSchema} from "../validations/contact.validation.js"


// récuperer le contact

export const getContact = async (req, res) => {
    try {
       
        const contact = await getContact();
        res.json(contact)

    } catch (error) {
        console.error("Erreur de la recuperation du contact dans le model", error.message)
        res.status(500).json({message: "erreur serveur lors de la recuperation du contact"})
    }
}

// creation du contact

export const create = async (req, res) => {
    try {
        
        const {name, prenom, adresse, telephonne, email, reseaux, loisirs, id_professionnel} = req.body
        const avatar = req.file ? req.file.filename : null
        
        // validation du contact
        
        const {error} = contactSchema.validate({name, prenom, adresse, telephonne, email, reseaux, loisirs, id_professionnel})
        if (error) {
            return res.status(400).json({message: error.details[0].message})
        }

        await createContact({name, prenom, adresse, telephonne, email, reseaux, loisirs, id_professionnel})
        res.status(201).json({message: "contact crée avec succés"})

    } catch (error) {
        console.error("erreur lors de la creation des annonces dans model", error.message)
        res.stattus(500).json({message: "erreur serveur lors de la creation du contact"})
    }
}