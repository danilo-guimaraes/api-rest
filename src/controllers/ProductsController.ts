import { Request, Response } from "express";
import { AppError } from "../utils/AppError.js";
import { z } from "zod";
class ProductsController {
  index(request: Request, response: Response) {
    const { page, limit } = request.query;

    response.send(`Pagina ${page} de ${limit}`);
  }

  create(request: Request, response: Response) {
    const bodySchema = z.object({
      name: z
      .string({ required_error: "Name is required!" })
      .trim()
      .min(6, {message: "Name must be 6 or more caracters"}),

      price: z
      .number({ required_error: "Price is required!" })
      .positive({message: "The price must be positive"}).gte(10,{message: "value number min 10"}),
    });

    const { name, price } = bodySchema.parse(request.body);

    // if (!name) {
    //   throw new AppError("Nome do produto é obrigatório");
    // }

    // if (name.trim().length < 6) {
    //   throw new AppError("Preço do produto precisa ter no minimo 6 caracters");
    // }

    // if (!price) {
    //   throw new AppError("Preço do produto é obrigatório");
    // }

    // if (price < 0) {
    //   throw new AppError("Preço do produto é invalido");
    // }
    // throw new Error("Erro ao tentar criar um produto!")
    // throw new AppError("Erro ao tentar criar um produto!");

    response.status(201).json({ name, price, user_id: request.user_id });
  }
}

export { ProductsController };
