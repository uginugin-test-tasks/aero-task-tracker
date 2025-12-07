export enum BADGE_VARIANT {
    DEFAULT,
    IDLE,
    PRIMARY,
    SUCCESS,
    WARNING,
    DANGER,
}

export const badgeVariantStyles: Record<BADGE_VARIANT, string> = {
    [BADGE_VARIANT.DEFAULT]: 'bg-gray-800 text-gray-300',
    [BADGE_VARIANT.IDLE]: 'bg-gray-700 text-gray-400',
    [BADGE_VARIANT.PRIMARY]: 'bg-blue-900 text-blue-200',
    [BADGE_VARIANT.SUCCESS]: 'bg-green-900 text-green-200',
    [BADGE_VARIANT.WARNING]: 'bg-yellow-900 text-yellow-200',
    [BADGE_VARIANT.DANGER]: 'bg-red-900 text-red-200',
};
