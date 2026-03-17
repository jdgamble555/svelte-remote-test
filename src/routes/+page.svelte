<script lang="ts">
	import { updateSettingsForm } from '$lib/settings.remote';
	import { updateSettingsSchema } from '$lib/settings.schema';

	type onSubmitType = Parameters<typeof updateSettingsForm.enhance>[0];

	const onSubmit: onSubmitType = async ({ submit }) => {
		try {
			await submit();
		} catch (error) {
			console.error(error);
		}
	};

	const { photo, display_name, email } = updateSettingsForm.fields;

	updateSettingsForm.fields.set({
		display_name: 'John Doe',
		email: 'john.doe@example.com'
	});
</script>

<h1 class="text-2xl font-bold">Settings</h1>

<form
	enctype="multipart/form-data"
	class="mt-8 flex flex-col space-y-8"
	{...updateSettingsForm.preflight(updateSettingsSchema).enhance(onSubmit)}
>
	<input accept="image/*" class="rounded border px-4 py-2" {...photo.as('file')} />
	<input
		class="rounded border px-4 py-2"
		{...display_name.as('text')}
		placeholder="e.g. 'John Doe'"
		oninput={() => updateSettingsForm.validate()}
	/>
	<input
		class="rounded border px-4 py-2"
		{...email.as('email')}
		oninput={() => updateSettingsForm.validate()}
	/>
	<button type="submit" class="rounded bg-blue-500 px-4 py-2 text-white disabled:opacity-50">
		Update Settings
	</button>
</form>

<pre
	class="mt-4 max-h-96 overflow-auto rounded-lg bg-gray-900 p-4 text-sm wrap-break-word whitespace-pre-wrap text-green-300">
{JSON.stringify(
		{
			values: updateSettingsForm.fields.value(),
			issues: updateSettingsForm.fields.allIssues()
		},
		null,
		2
	)}
</pre>
