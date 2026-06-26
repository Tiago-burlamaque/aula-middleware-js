import axios from 'axios'
import dotenv from 'dotenv'

dotenv.config()

export const conversar = async (req, res) => {
    try {
        const { message } = req.body;

        const url = '' + process.env.GEMINI_API_KEY;
        const resposta = await axios.post(url, {

        })
    } catch (error) {

    }
}