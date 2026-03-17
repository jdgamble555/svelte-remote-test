import * as v from 'valibot';

export const updateSettingsSchema = v.object({
    display_name: v.pipe(v.string(), v.minLength(1, 'Display name is required')),
    email: v.pipe(v.string(), v.email()),
    photo: v.pipe(
        v.file('Please select an image file.'),
        v.mimeType(
            ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
            'Please select a JPEG, PNG, WEBP, or GIF file.'
        ),
        v.maxSize(1024 * 1024 * 2, 'Please select a file smaller than 2MB.')
    )
});