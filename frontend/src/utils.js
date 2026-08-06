export const AVATAR_TYPES = [
    'image/jpeg',
    'image/png',
    'image/webp'
];

export function validateAvatar(file) {
    if (!file) return null;

    if (!AVATAR_TYPES.includes(file.type)) return 'Use a JPEG, PNG, or WEBP image.';

    if (file.size > 2 * 1024 * 1024) return 'Use an image that is 2MB or smaller.';

    return null;
}
