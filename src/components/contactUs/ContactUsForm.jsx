import React, { useState } from "react";
import { Veli, createWatch, validate, VeliConfig } from "@gd3v/veli";
import axios from "axios";
import { toast } from "sonner";

export default function ContactUsForm() {
	const [isLoading, setIsLoading] = useState(false);
	const [formData, setFormData] = useState({
		nom: "",
		email: "",
		tel: "",
		budge: "",
		entreprise: "",
		message: "",
	});
	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData({
			...formData,
			[name]: value,
		});
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		const form = document.getElementById("myForm");
		const validator = new Veli(form, "en");
		const result = validator.validate();
		if (result.status) {
			const response = await axios.post(
				"http://localhost:5000/api/send-estimate-mail",
				formData
			);
			if (response.status === 200) {
				toast.success(response.data.message);
			}
			toast.error("Une erreur est survenue l'hors de l'envoi");
		}
	};

	return (
		<div className="text-white">
			<form
				id="myForm"
				lang="en"
				className="width-700 mobile-w-100 ipad-w-100"
				data-veli-design="classic"
				onSubmit={handleSubmit}
			>
				<div className="d-flex gap-2 flex-wrap w-100 my-2">
					<div className="gdev-field-wrapper flex-grow-1  flex-shrink-0">
						<div className="veli-field-wrapper">
							<label htmlFor="nom">Nom ou societe</label>
							<input
								type="text"
								className=" border-t-0  border-l-0 border-r-0 br-0 border-secondary text-light mt-4"
								id="nom"
								placeholder="Aussar/KGS Sarl"
								name="nom"
								gdev_props='{"name":"nom","type":"text", "minWord": "2"}'
								onChange={handleChange}
							/>
						</div>
					</div>

					<div className="gdev-field-wrapper flex-grow-1  flex-shrink-0">
						<div className="capsule">
							<label htmlFor="mail">Adress e-mail</label>
							<input
								type="email"
								className=" border-t-0  border-l-0 border-r-0 br-0 border-secondary mt-4 text-light"
								placeholder="Aussar@mail.com"
								id="mail"
								name="email"
								gdev_props='{"name":"email","type":"password", "securityLevel": "s3"}'
								onChange={handleChange}
							/>
						</div>
					</div>
				</div>

				<div className="d-flex gap-2 flex-wrap w-100 my-4">
					<div className="gdev-field-wrapper flex-grow-1">
						<div className="capsule">
							<label htmlFor="tel">Numero de telephone</label>
							<input
								type="tel"
								className=" border-t-0  border-l-0 border-r-0 br-0 border-secondary mt-4 text-light"
								id="tel"
								placeholder="+23765498xxxx"
								name="tel"
								gdev_props='{"name":"tel","type":"text", "minWord": "2"}'
								onChange={handleChange}
							/>
						</div>
					</div>

					<div className="gdev-field-wrapper flex-grow-1">
						<div className="capsule">
							<label htmlFor="budget">Budget (fcfa)</label>
							<input
								type="number"
								className=" border-t-0  border-l-0 border-r-0 br-0 border-secondary mt-4 text-light"
								placeholder="800000"
								id="budget"
								name="budget"
								gdev_props='{"name":"budget","type":"number", "min": "7"}'
								onChange={handleChange}
							/>
						</div>
					</div>
				</div>

				<div className="gdev-field-wrapper my-4">
					<div className="capsule">
						<label htmlFor="entreprise">Entreprise</label>
						<input
							type="text"
							placeholder="KGS Sarl"
							className=" border-t-0  border-l-0 border-r-0 br-0 border-secondary text-light mt-4"
							id="entreprise"
							name="entreprise"
							gdev_props='{"name":"entreprise","type":"password", "securityLevel": "s3"}'
							onChange={handleChange}
						/>
					</div>
					<span class="gdev-error"></span>
				</div>

				<div className="gdev-field-wrapper my-4">
					<div className="capsule">
						<label htmlFor="message">Message</label>
						<textarea
							type="text "
							placeholder="Bonjour, nous sommes interesser par votre service de creation d'application web.Merci de nous recontacter pour une une discussion plus eloborer a ce sujet "
							id="message"
							className="py-4 height-150 border-t-0  border-l-0 border-r-0 br-0 border-secondary sb-i text-light mt-4"
							name="message"
							gdev_props='{"name":"message","type":"password", "securityLevel": "s3"}'
							onChange={handleChange}
						/>
					</div>
					<span class="gdev-error"></span>
				</div>

				<div className="mt-3 d-flex justify-content-center">
					<button
						type="submit"
						className="btn lift-3 btn-primary px-4 rounded-pill"
					>
						{isLoading ? "Envoi encours" : "Envoyer ma demande"}
					</button>
				</div>
			</form>
		</div>
	);
}
