import { form } from "$app/server";
import { updateSettingsSchema } from "./settings.schema";

export const updateSettingsForm = form(
    updateSettingsSchema,
    async ({ display_name, photo, email }) => {

        console.log('Updating settings with:', { display_name, email, photo });

    });