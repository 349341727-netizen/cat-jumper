namespace SpriteKind {
    export const Coin = SpriteKind.create()
    export const Flower = SpriteKind.create()
    export const Fireball = SpriteKind.create()
    export const weapon = SpriteKind.create()
    export const counter = SpriteKind.create()
    export const Boss = SpriteKind.create()
    export const Healthbar = SpriteKind.create()
}
sprites.onOverlap(SpriteKind.Player, SpriteKind.Coin, function (sprite, otherSprite) {
    if (6 < ammo) {
        ammo = 6
    } else {
        ammo += 1
        if (1 == ammo) {
            Ammoclip.setImage(img`
                f f f f f f f f f f f f f f f f 
                f f 2 1 f f f . . f f f . . f f 
                f 1 f f 2 f . f f . f . f f . f 
                f f f f 1 f f f f . f f f f . f 
                f f f 2 f f f f . f f f f . f f 
                f f 1 f f f f . f f f f . f f f 
                f 2 f f f f . f f f f . f f f f 
                f f f f f f f f f f f f f f f f 
                f f . . f f f . . f f f . . f f 
                f . f f . f . f f . f . f f . f 
                f f f f . f f f f . f f f f . f 
                f f f . f f f f . f f f f . f f 
                f f . f f f f . f f f f . f f f 
                f . f f f f . f f f f . f f f f 
                f f f f f f f f f f f f f f f f 
                . . . . . . . . . . . . . . . . 
                `)
        } else if (2 == ammo) {
            Ammoclip.setImage(img`
                f f f f f f f f f f f f f f f f 
                f f 2 1 f f f 2 1 f f f . . f f 
                f 1 f f 2 f 1 f f 2 f . f f . f 
                f f f f 1 f f f f 1 f f f f . f 
                f f f 2 f f f f 2 f f f f . f f 
                f f 1 f f f f 1 f f f f . f f f 
                f 2 f f f f 2 f f f f . f f f f 
                f f f f f f f f f f f f f f f f 
                f f . . f f f . . f f f . . f f 
                f . f f . f . f f . f . f f . f 
                f f f f . f f f f . f f f f . f 
                f f f . f f f f . f f f f . f f 
                f f . f f f f . f f f f . f f f 
                f . f f f f . f f f f . f f f f 
                f f f f f f f f f f f f f f f f 
                . . . . . . . . . . . . . . . . 
                `)
        } else if (3 == ammo) {
            Ammoclip.setImage(img`
                f f f f f f f f f f f f f f f f 
                f f 2 1 f f f 2 1 f f f 2 1 f f 
                f 1 f f 2 f 1 f f 2 f 1 f f 2 f 
                f f f f 1 f f f f 1 f f f f 1 f 
                f f f 2 f f f f 2 f f f f 2 f f 
                f f 1 f f f f 1 f f f f 1 f f f 
                f 2 f f f f 2 f f f f 2 f f f f 
                f f f f f f f f f f f f f f f f 
                f f . . f f f . . f f f . . f f 
                f . f f . f . f f . f . f f . f 
                f f f f . f f f f . f f f f . f 
                f f f . f f f f . f f f f . f f 
                f f . f f f f . f f f f . f f f 
                f . f f f f . f f f f . f f f f 
                f f f f f f f f f f f f f f f f 
                . . . . . . . . . . . . . . . . 
                `)
        } else if (4 == ammo) {
            Ammoclip.setImage(img`
                f f f f f f f f f f f f f f f f 
                f f 2 1 f f f 2 1 f f f 2 1 f f 
                f 1 f f 2 f 1 f f 2 f 1 f f 2 f 
                f f f f 1 f f f f 1 f f f f 1 f 
                f f f 2 f f f f 2 f f f f 2 f f 
                f f 1 f f f f 1 f f f f 1 f f f 
                f 2 f f f f 2 f f f f 2 f f f f 
                f f f f f f f f f f f f f f f f 
                f f 2 1 f f f . . f f f . . f f 
                f 1 f f 2 f . f f . f . f f . f 
                f f f f 1 f f f f . f f f f . f 
                f f f 2 f f f f . f f f f . f f 
                f f 1 f f f f . f f f f . f f f 
                f 2 f f f f . f f f f . f f f f 
                f f f f f f f f f f f f f f f f 
                . . . . . . . . . . . . . . . . 
                `)
        } else if (5 == ammo) {
            Ammoclip.setImage(img`
                f f f f f f f f f f f f f f f f 
                f f 2 1 f f f 2 1 f f f 2 1 f f 
                f 1 f f 2 f 1 f f 2 f 1 f f 2 f 
                f f f f 1 f f f f 1 f f f f 1 f 
                f f f 2 f f f f 2 f f f f 2 f f 
                f f 1 f f f f 1 f f f f 1 f f f 
                f 2 f f f f 2 f f f f 2 f f f f 
                f f f f f f f f f f f f f f f f 
                f f 2 1 f f f 2 1 f f f . . f f 
                f 1 f f 2 f 1 f f 2 f . f f . f 
                f f f f 1 f f f f 1 f f f f . f 
                f f f 2 f f f f 2 f f f f . f f 
                f f 1 f f f f 1 f f f f . f f f 
                f 2 f f f f 2 f f f f . f f f f 
                f f f f f f f f f f f f f f f f 
                . . . . . . . . . . . . . . . . 
                `)
        } else if (6 == ammo) {
            Ammoclip.setImage(img`
                f f f f f f f f f f f f f f f f 
                f f 2 1 f f f 2 1 f f f 2 1 f f 
                f 1 f f 2 f 1 f f 2 f 1 f f 2 f 
                f f f f 1 f f f f 1 f f f f 1 f 
                f f f 2 f f f f 2 f f f f 2 f f 
                f f 1 f f f f 1 f f f f 1 f f f 
                f 2 f f f f 2 f f f f 2 f f f f 
                f f f f f f f f f f f f f f f f 
                f f 2 1 f f f 2 1 f f f 2 1 f f 
                f 1 f f 2 f 1 f f 2 f 1 f f 2 f 
                f f f f 1 f f f f 1 f f f f 1 f 
                f f f 2 f f f f 2 f f f f 2 f f 
                f f 1 f f f f 1 f f f f 1 f f f 
                f 2 f f f f 2 f f f f 2 f f f f 
                f f f f f f f f f f f f f f f f 
                . . . . . . . . . . . . . . . . 
                `)
        } else if (0 == ammo) {
            Ammoclip.setImage(img`
                f f f f f f f f f f f f f f f f 
                f f . . f f f . . f f f . . f f 
                f . f f . f . f f . f . f f . f 
                f f f f . f f f f . f f f f . f 
                f f f . f f f f . f f f f . f f 
                f f . f f f f . f f f f . f f f 
                f . f f f f . f f f f . f f f f 
                f f f f f f f f f f f f f f f f 
                f f . . f f f . . f f f . . f f 
                f . f f . f . f f . f . f f . f 
                f f f f . f f f f . f f f f . f 
                f f f . f f f f . f f f f . f f 
                f f . f f f f . f f f f . f f f 
                f . f f f f . f f f f . f f f f 
                f f f f f f f f f f f f f f f f 
                . . . . . . . . . . . . . . . . 
                `)
        }
    }
    info.changeScoreBy(1)
    otherSprite.destroy()
})
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (1 <= ammo) {
        Candycane = sprites.create(assets.image`claw`, SpriteKind.weapon)
        animation.runImageAnimation(
        Candycane,
        [img`
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            `,img`
            . . . . . . . . f f f f f . . . 
            . . . . . . f f 1 1 2 2 1 f . . 
            . . . . . f 2 2 1 d 2 2 1 f . . 
            . . . . f 1 3 2 1 1 2 3 1 1 f . 
            . . . . f 1 2 2 1 f 3 2 1 d f . 
            . . . . f d 2 f f . f 2 1 1 f . 
            . . . . . f f . . . f 2 d 1 f . 
            . . . . . . . . . f 1 2 1 f . . 
            . . . . . . . . f 1 d 3 1 f . 3 
            . . . . . . . f 2 1 1 2 f . . 1 
            . . . . . . f 2 3 d 1 f . . . 3 
            . . . . . f 1 2 2 1 f . . 3 3 1 
            . . . . f 1 1 3 2 f . . . . 1 . 
            . . . f 2 d 1 2 f . 3 3 1 . 3 . 
            . . . f 3 1 f f . . . 1 3 . 3 . 
            . . . . f f . . . . . . 1 . . . 
            `,img`
            . . . . . . . . 3 . . 3 . . 3 . 
            . . . . . 3 . . 3 . . 1 . . 1 . 
            . . . . 3 3 . 3 1 . 3 . . . 3 . 
            . f f . . . . 3 . . 3 . . 1 . . 
            f 3 2 f . . . 1 . . f f f . . 3 
            f 1 d 1 f . 3 . . f d 1 1 f . 1 
            . f 1 1 1 f . . . f 2 2 3 2 f . 
            . f 2 3 2 2 f . . . f 2 2 2 f . 
            . . f 2 2 3 2 f . . f 1 1 1 1 f 
            . . . f 1 d 1 1 f . . f 1 d 1 f 
            . . . . f 1 1 d 1 f f 3 2 2 2 f 
            . . . . . f 2 3 2 2 2 2 3 2 2 f 
            . . . . . . f 1 1 d 1 1 1 1 1 f 
            . . . . . . . f f 1 1 d 1 f f . 
            . . . . . . . . . f f f f . . . 
            . . . . . . . . . . . . . . . . 
            `,img`
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            `],
        100,
        false
        )
        if (Hops_and_Paw.vx < 0) {
            animation.runImageAnimation(
            Candycane,
            [img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `,img`
                . . . f f f f f . . . . . . . . 
                . . f 1 2 2 1 1 f f . . . . . . 
                . . f 1 2 2 d 1 2 2 f . . . . . 
                . f 1 1 3 2 1 1 2 3 1 f . . . . 
                . f d 1 2 3 f 1 2 2 1 f . . . . 
                . f 1 1 2 f . f f 2 d f . . . . 
                . f 1 d 2 f . . . f f . . . . . 
                . . f 1 2 1 f . . . . . . . . . 
                3 . f 1 3 d 1 f . . . . . . . . 
                1 . . f 2 1 1 2 f . . . . . . . 
                3 . . . f 1 d 3 2 f . . . . . . 
                1 3 3 . . f 1 2 2 1 f . . . . . 
                . 1 . . . . f 2 3 1 1 f . . . . 
                . 3 . 1 3 3 . f 2 1 d 2 f . . . 
                . 3 . 3 1 . . . f f 1 3 f . . . 
                . . . 1 . . . . . . f f . . . . 
                `,img`
                . 3 . . 3 . . 3 . . . . . . . . 
                . 1 . . 1 . . 3 . . 3 . . . . . 
                . 3 . . . 3 . 1 3 . 3 3 . . . . 
                . . 1 . . 3 . . 3 . . . . f f . 
                3 . . f f f . . 1 . . . f 2 3 f 
                1 . f 1 1 d f . . 3 . f 1 d 1 f 
                . f 2 3 2 2 f . . . f 1 1 1 f . 
                . f 2 2 2 f . . . f 2 2 3 2 f . 
                f 1 1 1 1 f . . f 2 3 2 2 f . . 
                f 1 d 1 f . . f 1 1 d 1 f . . . 
                f 2 2 2 3 f f 1 d 1 1 f . . . . 
                f 2 2 3 2 2 2 2 3 2 f . . . . . 
                f 1 1 1 1 1 d 1 1 f . . . . . . 
                . f f 1 d 1 1 f f . . . . . . . 
                . . . f f f f . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `,img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `],
            100,
            false
            )
            Candycane.setPosition(Hops_and_Paw.x + -20, Hops_and_Paw.y - 0)
        } else {
            Candycane.setPosition(Hops_and_Paw.x + 15, Hops_and_Paw.y - 0)
        }
        ammo += -1
        if (1 == ammo) {
            Ammoclip.setImage(img`
                f f f f f f f f f f f f f f f f 
                f f 2 1 f f f . . f f f . . f f 
                f 1 f f 2 f . f f . f . f f . f 
                f f f f 1 f f f f . f f f f . f 
                f f f 2 f f f f . f f f f . f f 
                f f 1 f f f f . f f f f . f f f 
                f 2 f f f f . f f f f . f f f f 
                f f f f f f f f f f f f f f f f 
                f f . . f f f . . f f f . . f f 
                f . f f . f . f f . f . f f . f 
                f f f f . f f f f . f f f f . f 
                f f f . f f f f . f f f f . f f 
                f f . f f f f . f f f f . f f f 
                f . f f f f . f f f f . f f f f 
                f f f f f f f f f f f f f f f f 
                . . . . . . . . . . . . . . . . 
                `)
        } else if (2 == ammo) {
            Ammoclip.setImage(img`
                f f f f f f f f f f f f f f f f 
                f f 2 1 f f f 2 1 f f f . . f f 
                f 1 f f 2 f 1 f f 2 f . f f . f 
                f f f f 1 f f f f 1 f f f f . f 
                f f f 2 f f f f 2 f f f f . f f 
                f f 1 f f f f 1 f f f f . f f f 
                f 2 f f f f 2 f f f f . f f f f 
                f f f f f f f f f f f f f f f f 
                f f . . f f f . . f f f . . f f 
                f . f f . f . f f . f . f f . f 
                f f f f . f f f f . f f f f . f 
                f f f . f f f f . f f f f . f f 
                f f . f f f f . f f f f . f f f 
                f . f f f f . f f f f . f f f f 
                f f f f f f f f f f f f f f f f 
                . . . . . . . . . . . . . . . . 
                `)
        } else if (3 == ammo) {
            Ammoclip.setImage(img`
                f f f f f f f f f f f f f f f f 
                f f 2 1 f f f 2 1 f f f 2 1 f f 
                f 1 f f 2 f 1 f f 2 f 1 f f 2 f 
                f f f f 1 f f f f 1 f f f f 1 f 
                f f f 2 f f f f 2 f f f f 2 f f 
                f f 1 f f f f 1 f f f f 1 f f f 
                f 2 f f f f 2 f f f f 2 f f f f 
                f f f f f f f f f f f f f f f f 
                f f . . f f f . . f f f . . f f 
                f . f f . f . f f . f . f f . f 
                f f f f . f f f f . f f f f . f 
                f f f . f f f f . f f f f . f f 
                f f . f f f f . f f f f . f f f 
                f . f f f f . f f f f . f f f f 
                f f f f f f f f f f f f f f f f 
                . . . . . . . . . . . . . . . . 
                `)
        } else if (4 == ammo) {
            Ammoclip.setImage(img`
                f f f f f f f f f f f f f f f f 
                f f 2 1 f f f 2 1 f f f 2 1 f f 
                f 1 f f 2 f 1 f f 2 f 1 f f 2 f 
                f f f f 1 f f f f 1 f f f f 1 f 
                f f f 2 f f f f 2 f f f f 2 f f 
                f f 1 f f f f 1 f f f f 1 f f f 
                f 2 f f f f 2 f f f f 2 f f f f 
                f f f f f f f f f f f f f f f f 
                f f 2 1 f f f . . f f f . . f f 
                f 1 f f 2 f . f f . f . f f . f 
                f f f f 1 f f f f . f f f f . f 
                f f f 2 f f f f . f f f f . f f 
                f f 1 f f f f . f f f f . f f f 
                f 2 f f f f . f f f f . f f f f 
                f f f f f f f f f f f f f f f f 
                . . . . . . . . . . . . . . . . 
                `)
        } else if (5 == ammo) {
            Ammoclip.setImage(img`
                f f f f f f f f f f f f f f f f 
                f f 2 1 f f f 2 1 f f f 2 1 f f 
                f 1 f f 2 f 1 f f 2 f 1 f f 2 f 
                f f f f 1 f f f f 1 f f f f 1 f 
                f f f 2 f f f f 2 f f f f 2 f f 
                f f 1 f f f f 1 f f f f 1 f f f 
                f 2 f f f f 2 f f f f 2 f f f f 
                f f f f f f f f f f f f f f f f 
                f f 2 1 f f f 2 1 f f f . . f f 
                f 1 f f 2 f 1 f f 2 f . f f . f 
                f f f f 1 f f f f 1 f f f f . f 
                f f f 2 f f f f 2 f f f f . f f 
                f f 1 f f f f 1 f f f f . f f f 
                f 2 f f f f 2 f f f f . f f f f 
                f f f f f f f f f f f f f f f f 
                . . . . . . . . . . . . . . . . 
                `)
        } else if (6 == ammo) {
            Ammoclip.setImage(img`
                f f f f f f f f f f f f f f f f 
                f f 2 1 f f f 2 1 f f f 2 1 f f 
                f 1 f f 2 f 1 f f 2 f 1 f f 2 f 
                f f f f 1 f f f f 1 f f f f 1 f 
                f f f 2 f f f f 2 f f f f 2 f f 
                f f 1 f f f f 1 f f f f 1 f f f 
                f 2 f f f f 2 f f f f 2 f f f f 
                f f f f f f f f f f f f f f f f 
                f f 2 1 f f f 2 1 f f f 2 1 f f 
                f 1 f f 2 f 1 f f 2 f 1 f f 2 f 
                f f f f 1 f f f f 1 f f f f 1 f 
                f f f 2 f f f f 2 f f f f 2 f f 
                f f 1 f f f f 1 f f f f 1 f f f 
                f 2 f f f f 2 f f f f 2 f f f f 
                f f f f f f f f f f f f f f f f 
                . . . . . . . . . . . . . . . . 
                `)
        } else if (0 == ammo) {
            Ammoclip.setImage(img`
                f f f f f f f f f f f f f f f f 
                f f . . f f f . . f f f . . f f 
                f . f f . f . f f . f . f f . f 
                f f f f . f f f f . f f f f . f 
                f f f . f f f f . f f f f . f f 
                f f . f f f f . f f f f . f f f 
                f . f f f f . f f f f . f f f f 
                f f f f f f f f f f f f f f f f 
                f f . . f f f . . f f f . . f f 
                f . f f . f . f f . f . f f . f 
                f f f f . f f f f . f f f f . f 
                f f f . f f f f . f f f f . f f 
                f f . f f f f . f f f f . f f f 
                f . f f f f . f f f f . f f f f 
                f f f f f f f f f f f f f f f f 
                . . . . . . . . . . . . . . . . 
                `)
        }
        pause(1000)
    } else {
        pause(1000)
    }
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (Hops_and_Paw.vy == 0) {
        Hops_and_Paw.vy = -150
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`tile2`, function (sprite, location) {
    current_level += 1
    startLevel()
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Flower, function (sprite, otherSprite) {
    animation.runImageAnimation(
    otherSprite,
    [img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . 2 2 . . . 
        . . . . . . . . . . . 2 2 7 7 7 
        5 . . . . . . . . 5 . 2 2 7 7 7 
        . 5 . . 5 . . . 5 . . 2 2 7 7 7 
        . 5 . . 5 . . . 5 . . 7 2 7 7 . 
        . 5 . . 5 . . . 5 . . 7 7 7 . . 
        2 2 2 7 2 2 7 2 2 2 . 7 7 7 . . 
        2 2 7 7 2 2 7 7 2 2 . 7 2 7 7 . 
        2 2 7 2 2 2 2 7 2 2 . 2 2 7 7 7 
        2 2 7 2 2 2 2 7 2 2 . 2 2 7 7 7 
        2 2 7 2 2 2 2 7 2 2 . 2 2 7 7 7 
        2 2 7 2 2 2 2 7 2 2 . 2 2 . . . 
        2 7 7 2 2 2 2 7 7 2 . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `],
    500,
    false
    )
    pause(500)
    sprites.destroy(otherSprite)
    evil_elf = sprites.create(img`
        ........................................dbbcccffffcccbbdd.......................................................................................................
        ....................................dbcffffffffffffffffffccbd...................................................................................................
        .................................dbcffffff2222222222222ffffffcd.................................................................................................
        ...............................bcffff2222222222222222222222fffffb...............................................................................................
        .............................bffff2222222222222222222222222222ffffb.............................................................................................
        ...........................cffff22222222222222222222222222222222fffcd...........................................................................................
        .........................bfffffffffff2222222222222222222222222222ffffb..........................................................................................
        .......................dcfff222222222e2ff2222222222222222222222222ffffc.........................................................................................
        ......................bfff222222222222222eff22222222222222222222222feffc........................................................................................
        .....................cffe2222222222222222222ff2222222222222222222222fefffd......................................................................................
        ...................dcffe2222222222222222222222ff222222222222222222222e2fffb.....................................................................................
        ..................dfff2222222222222222222222222ef22222222222222222222f22effb....................................................................................
        .................dffe2222222222222222222222222222ef2222222222222222222f22effc...................................................................................
        ................dffe222222222222222222222222222222ef222222222222222222f222effb..................................................................................
        ................ffe222222222222222222222222222222222f2222222222222222222222effb...........................dbbbbd................................................
        ...............cfe222eeffffffffffffce2222222222222222e22222222222222222f2222fffb.........................bffffffcd..............................................
        ..............bfe2cfffffff111111ffffffffe2222222222222ef2222222222222222e2222fffd......................dfffeeeefffb.............................................
        .............dffffff111111111111111111fffffe22222222222ef222222222222222f22222fff.....................bffe22efcccffc............................................
        .............cfff1111111111111111111111111ffff2222222222e222222222222222f22222effc...................bfe222eefccccffd...........................................
        ...........cff111111111111111111111111111111ffff222222222e222222222222222e22222effc.................bfcceeefffffccffc...........................................
        .........dcf1111111111111111111111111111111111fffe22222eeef22222222222222f222222effd...............dfccccffcddbffceffd..........................................
        ........bff1111111111111111111111111111111111111fff22eeeeeef2222222222222f2222222fff...............ccccccffccccffffffcbdd.......................................
        .......cf11111111111111111111111111111111111111111ffeeeeeeeef222222222222f2222222effc.............cfffffffffffffffffffffffccbd..................................
        ......cf1111111111111111111111111111111111111111111fffeeeeeef2222222222222e2222222effd.........dcfffffffffffffffffffffffffffffccd...............................
        .....cf111111111111111111111111111111111111111111111fffeeeeeef222222222222f22222222fff......dcffffffffceeeebbbbbbbbbbeeeccffffffffcd............................
        ....cf1111ff111111111111111111111111111111111111111111ffeeeeefeef222222222fee222222effb...deffffffcebb1111111111111111eeeeeeecffffffcb..........................
        ...df111fff1111111111111111111111111111111111111111111fffeeeeefffff2222222feee222222fffddcfffffcee11111111111111111111eeeeeeeeeecffffffb........................
        ...ff1fff1111111111111111111111111111111111111111111111fffeeeeff77ff222222feeee22222effffffffeeeeee1111111111111111111111eeeeeeeeeeffffffd......................
        ..bfcff1111111111111111111111111111111111111111111111111fffeeef777eff22222feeeee2222ecfffffeeeeeeee1111111111111111111111eeeeeeeeeeeecffffcd....................
        ..ffff111111111111111111111111111111111111111111111111111ffeeff7777ff22222feeeeee222fffffeeeeeeee111111111111111111111111eeeeeeeeeeeeeecffffb...................
        .dff111111111111fffffffffffffff111111111111111111111111111ffcf77777efff222feeeeeee2fffffeeeeeeeee111111111111111111111111eeeeeeeeeeeeeeeeffffc..................
        .dff111111111fffffffffffffffffffff111111111111111111111111fff7777777ff2222feeeeeeeffffeeeeeeeeeee11111111111111111111111111eeeeeeeeeeeeeeeeffffd................
        .cf11111111fffffc777777777777ecffffff1111111111f1111111111fe77777777eff222feeeeeeffffeeeeeeeeeeee11111111111111111111111111eeeeeeeeeeeeeeeeeffffd...............
        bf11111111fffffc77777777777777777efffff111111111f11111111f77777777777ff222feeeeeffffeeeeeeeeeee1111111111111111111111111111eeeeeeeeeeeeeeeeeeffffd..............
        ff1111111ffffff777777777777777777eefffffff1111111ff11111f77777e777777ef222feeeeffffeeeeeeeeeeee1111111111111111111111111111eeeeeeeeeeeeeeeeeeeffffd.............
        f1111111ffffff777777777777777777cfcccccffff1111111ff111f777777e7777777ff22fceeffffeeeeeeeeeeeee1111111111111111111111111111eeeeeeeeeeeeeeeeeeeecffcd............
        f111111fffe77ec7777777777e77777ccccfe777effff111111ff1fe77777f77777777ff22feeffffeeeeeeeeeeeeeee111111111111111111111111111eeeeeeeeeeeeeeeeeeeeefffc............
        f111111ffe77777e7e777777e77777ecccfc777777cffff11111ffc77777ee77777777ff22feffffeeeeeeeeeeeeeeee111111111111111111111111111eeeeeeeeeeeeeeeeeeeeeefffb...........
        f111111fc777777e77e7777e77777fcccfc66677777effff1111ff777777f777777777cf22fffffeeeeeeeeeeeeeeeee111111111111111111111111111eeeeeeeeeeeeeeeeeeeeeeefffd..........
        f111111fe7777777e77ee6777777fcccffccc66677777efff1111f777777fffc777777ef2fffffeeeeeeeeeeeeeeeeee111111111111111111111111111eeeeeeeeeeeeeeeeeeeeeeeeffc..........
        f11111ffccfff777777777777777cfcffcfcffc66777777fff11fe7777e7f666c77777ef2ffffeeeeeeeeeeeeeeeeeeee11111111111111111111111111eeeeeeeeeeeeeeeeeeeeeeeefffd.........
        f11111ffcfccfc7777775efce77fcfcfb111d1efc777777ffff1f777777ff6666c7777ef2fffeeeeeeeeeeeeeeeeeeeee11111111111111111111111111eeeeeeeeeeeeeeeeeeeeeeeeeffc.........
        f11111ffcffcccf7777e7f7777fcccfe1111111dcc77777ccffff777777ee6666e7777efffffeeeeeeeeeeeeeeeeeeeee111111111111111111111111eeeeeeeeeeeeeeeeeeeeeeeeeeecfc.........
        ff1111fccfcfcccfe777ee777ecccffd1111111ddc77777cccffc7777777fffc6c7777effffeeeeeeeeeeeeeeeeeeeeee111111111111111111111111eeeeeeeeeeeeeeeeeeeeeeeeeeeeffc........
        bff111ffffcffcccc7e7ee777fcccfb1111111ecdbe777ecccffc7777777ffff677777efffeeeeeeeeeeeeeeeeeeeeeeeee1111111111111111111111eeeeeeeeeeeeeeeeeeeeeeeeeeeecffc.......
        .cf1111ffcfddfccccc7fe777cfcfcd111111dffddf777efcfcee7777777efff777777effeeeeeeeeeeeeeeeeeeeeeeeeee1111111111111111111111eeeeeeeeeeeeeeeeeeeeeeeeeeeeefffc......
        ..cff111fce11dfcccf7fe77cccffd1111111dffb1cc77effc77e7777777efff777777fffeeeeeeeeeeeeeeeeeeeeeeeeeeee11111111111111111eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeffffb.....
        ...cffffffd111bfccf7fc77cccfb11111111dffb1cc777fc777777777777fe7e7777effeeeeeeeeeeeeeeeeeeeeeeeeeeeee11111111111111111eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeefeffd....
        ....dcfffc11111bfcfefc7eccfe111111111dffdbe7777e7777777777777e77f7777ffeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee11111111111eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeefecfc....
        .......cfe111111bffcff6fcfe11111111111efee777777eee777777777ee77c777effeeeeeeeeeeeeeceeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeefebffd...
        .......cfb1111111bffffcffe111111111111dce77777effffff7777666e777f777ffeeeeeeeeeeeeeceeeeeeeeeeeeeeeeeeeeeeeeddddeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeebcfc...
        .......cfb11111111deffffd111111111111dce77777fffebecff777766f66cc77cfceeeeeeeeeeeceeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeebbff...
        .......cfb111111d11dfcfe111111111111dec77777ffebbd1dfff777777ecc77effeeeeeeeeeeefeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeebffb..
        .......cfbddddddd11bffccd11111111111df77777ffb1ded11fffc7777777777ffceeeeeeeeeefeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeebeefc..
        .......cfefffffffd1bffeebd111111111df77777efe111e1ddffff777777777effeeeeeeeeeeceeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeff..
        .......bfff77777efcbfc77cd11111111dbe77777ffd111bccfffffc77777777ffceeeeeeeeeceeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeffd.
        .......cfe777777777fcc77ee111d1111df77777ffed111effffffff7776777effeeeeeeeeeefeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeffb.
        ......dfe77777777777ef777ecedd11d1be7777effed11dfffffffff7777666ffceeeeeeeeefeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeecfc.
        ......cf77777777777777c7ec7ecebbeef77777ffffceecfffffffffe777cc6ffeeeeeeeeeefeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeefc.
        ......cf777777777777777fe7777feee7e7777cfeefffffffebbefbfc777efffceeeeeeeeecceeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeefc.
        .....dff77777777777777e777777f777777777fcddcfffffe34eecdfc77766ffeeeeeeeeeefeeeeeeeeeeecfceeeceeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeff.
        .....cff77777777777777e777776f77777777ffd11effffe34eeefdfc77766ffeeeeeeeeeefeeeeeeeeefceeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeff.
        .....fffc67777777777777777766f7777777cfb111bfcff33eefbebff77ecffffffffceeffffeeeeeeefeebeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeff.
        ....dfeff66677777777777777666f777777efc1111bcefedeeec111ffefffccceeeecfff2222ff2ffcceeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeff.
        ....bf7cfc666777777777777666fe77777efc11111eeef33eeefd1dffff77777777777eff2222f222feeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeefc.
        ....cf77ff66666777777777666ef777777ffbdd11bfeec33eeeebbbff777777777777777cf2222f22fceeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeecfc.
        ....ff77effc66666677777666ff77777effefffccfbeeed4eeeefbff77777777777777777eff222222fbeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeecfb.
        ....ff777efffc6666666666fff77777effbbfffffc3eeed4eeeeecfe777777777777777777ff222222ffceeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeffb.
        ....ff77777cffffffccfffffc77777cfcdddfffffedbeed4effffffc77ef777777777777777f22222222ffeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeffd.
        ....ff7777777effffffffcc67777effbd111fffffbd4ebdeed1dbff66fe7777777777777777ff222222f22fceeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeecfc..
        ....cfe77777777777777777777effcd1111dfffffbddb43c111dcffcfe77777777777777777cf222222f222fceeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeffb..
        ....dff7777777e77777777eeffffcbd1111bfffff333333cdddcfe7fc777777777777777777cf222222f2222feeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeff...
        .....ff7777777ecfffffffffebdbffebbbefc6ccf3bcfcebebcfc77f7777777777777777777cff22222222222feeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeceeeeffb...
        .....bff7777777777eeecebd1d11f77eeee77777fbc111effffc777f7777777777777777777cff22222222222feeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeefeeeefc....
        ......cfc7777777777777cbd1ddee77777777777fee11dbeffe7777f7777eccc77777777777fff2222222222222eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeefeeeffd....
        ......dffc7777777777777ecfffc777777cbcfc7eefddbfff77777efc6cf777777777777777fff2222222222222eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeefeecfd.....
        .......bffc677777777777777777777f77eb1ddcfceefffc77777efffcf777777777777777efff222222222222feeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeecfecfd......
        ........bffc6777777777777777777c7777fdddbecffff777777ffffffe777777777777777cfff2222222222222eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeffff........
        .........bfff677777777777777777f77777fefffffc777777cffffcff7777777777777777ffff22f22f22222f2eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeffc.........
        ..........bfff6777777777777777ee77cffffff77777777ffffccccff777777777e77776cfcff2ff22f22222f2eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeecfc..........
        ...........dfffc67777777777777cc77777777777777efffff77cccff7766ffffcfcc6ccffcf22ff2222222ff2eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeffc..........
        ............dcfffc677777777777efc777777777eeffffffc777ccfffc66cceeeecffffffccf2ff22f22222feeceeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeecffd..........
        ..............bfffcc66677777777fffffffffffffffff11f777ffffffccccebbbef77eeffccffffff2222ffeeeceeeeeeeeeeeeeeeeeeeeeeeeeebeeeeeeeeeeeeeeeeeeeeeeeeeffc...........
        ................bffffcc666666666ccfffffffffff111111fcef1111fcfffebbeee7777efffffcff2222ffffeeeceeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeefffd...........
        ..................bffffffccfcccccccfffffffff111fffffff1111fc777ceee77777777ffffffffff2fcdbffeeeceeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeecfeeeeeefffc............
        ....................dccffffffffffffffffff222f11ff1111f111ff7777ee7777777777ffccffcfccfcd..bffceecceeeeeeeeeeeeeeeeeeeeeeeceeeeeeeeeeeecfceeeeeecffcd............
        ........................dbccccccccbbf2222222f11f1111f1111fe7777777777777777ffccccccffc.....bfffeeeceeeeeeeeeeeeeeeeeeeeeeeccceeeeeeecffceeeeeeffffd.............
        ...................................cf2222222ffff1111f1111f7777777777777777ecffccccfcd.......dcffceeeeceeeeeeeeeeeeeeeeeeeeeecffffffffeeeeeeeeffffd..............
        ..................................bf2222222fffff11111111fc777777777777777ec7effffcd...........cfffceeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeecffffd...............
        ..................................f2222222ff22f111111111fc77777777777777ee777fd.................ffffceeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeefffff.................
        .................................df22222f22222f111111111fc7777777777777777777fd..................dfffffeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeefffffc..................
        .................................bf22222222222f111111111f7777777777777777777ec.....................dcfffffceeeeeeeeeeeeeeeeeeeeeeeeeeffffffcd...................
        .................................2f22222222222f111111111f6777777777777777777fc.......................dbffffffffceeeeeeeeeeeeeeeeecfffffffcd.....................
        .............dcccfccb............2222222222222f111111111f677777777777777777fcfd.........................dbffffffffffffffffffffffffffffcbd.......................
        ...........dcfffffffffb..........2f22222222222f111111111f6c777777777777777fc7fbddddd.......................dbcfffffffffffffffffffffbb...........................
        ..........cffff22222fffb.........2f22222222222f111111111fcc77777777777777e77efeeeeeefcb.........................dbbccfffffffccbbd...............................
        ........dcfff222222222ffb........bf22222222222f1111111111fcc7777777777777777ffbbbbbbbefc........................................................................
        .......dfff222222222222ffd.......dff2222222222ff111111111fcfc67777777777777ffebbbbbbefffb.......................................................................
        ......dfff22222222222222fc........cff222222222ff1111f1111ffffc66777777777efffebbbbbefcecc.......................................................................
        ......fff222222222222222ff.........cff22222222fff111ff111111fffcc66666ccfffeccceeeefceecc.......................................................................
        .....cff2222222222222f222fb.........cffffffffffff1111ff1111fff1ffffffffffefebbbcceffceefb.......................................................................
        ....dff2222222222222f2222fc........dffffffffffffff1111fff11fff111feeeeeeeeefebbbbffcccefd.......................................................................
        ....fff222222222222f22222fc.......df111111f11111ffff11fffffff1111feeeebbbebefebbbbfffffc........................................................................
        ...dff2222222222222ff222ffb......dff1111111111111ffffff111f111111feeeebbbbbbbcebbbbbecfbd.......................................................................
        ...cff2222222222222ff222ff......df11111111111111111fff11111111111fceeebbbbbbbeebbbbbbbffffc.....................................................................
        ...ff22222222222f22fcffffd......cf1111111111111111f11111111111111fceebbbbbbefffeebbbbbf222f2....................................................................
        ..dff222222222222fffdbbbd......cf111111111111ffff1f111111111111111febbbbbeffccfeebeeeef222222...................................................................
        ..df222222222222222fd..........ff11ff111ffffffceeff111111111111111febbbbefccccfebbbbef22222222..................................................................
        ..bf222fff2222222222fd........dfffffffffffe22eeddbf111111111111111fcbbbefeeccfceebbeff2222222fb.................................................................
        ..bf2f22222f222222222fb........bcbfffcccf2222eeedcf111111111111ff1ffbbefeeeecfeeeeecf222222222fd................................................................
        ..bf222222222222222222fb..........bd..bf2222eeeccf111111111111fff11febfeeeeeffeeeeff2222222222ffd...............................................................
        ..dff22222222222222222ffd............dfe222eeeefcf11111111111ffdcf11feceeeecfceeeff222222222222ffbd.............................................................
        ..df2222222222222222222ffd.....dbbd..cb11eeeeefcdf1111111111ffd.dff1fffeeecffccfff222222222222222ffcd...........................................................
        ..df22222222222222222222fc...dfffffcdc111deeeff.df111111111ff....dffcffffff22ff2bf22222222222222222ffb..........................................................
        ...f222222222222222222222fc..ff2222ffc111ddcefb.df11111111ffd.....dff22ff22222222ff22222222222222222ffc.........................................................
        ...cf222222222222222222222fdbf222222ffc1dddbfc..bf1111111ffb.......dcf2222222222222222222222222222222ffb........................................................
        ...bf222222222222222222222ff222222222ffcdddef...bf111111ffb..........cff2222222ff222222222222222222222ff........................................................
        ...df2222222222222222222222ff2222222222fbddfb...bff1111ffb...........dffff22222ff222ff2222f222222222222fc.......................................................
        ....ff2222222222222222222222f2222222222ffbbfd...bff111ffc.............fbeff2222ff22feef2222222222222222fc.......................................................
        ....bf2222222222222222222222fff222222222ffcc....bff11ffc..............bedbefff22ff2feeeef22f22222222222ffd......................................................
        .....cf2222222222222222222222f2ff22222222ffb....dff1ffcd..............dfdddbefffffffe2eeff2ff2222222222ffb......................................................
        ......f2222222222222222222222222f22222222ffd....dfffffd................ccddddeeffcbfe222effff22222222222fc......................................................
        ......bf2222222222222222222222f22f22222222fb.....ffffb.................dfbdbe222ecdfeee2effff22222222222fc......................................................
        .......cf22222222222222222f222222222222222fc.....cffc...................cffee2222fccbbdceffff22222222222fc......................................................
        ........cf22222222222222222f22222222222222ffd....dffd....................ffeee222e11111dfffff22222222222fc......................................................
        .........cf22222222222222222f2222222f22222ffd.....bd.....................dffeee22e111111ef2bf2222222222ffc......................................................
        ..........cf22222222222222222f2222222f22222fb.............................bffeee2b1111ddfc2222222222222ffc......................................................
        ...........cf22222222222222222f222222f22222fd..............................bfffeeddddddcfd2dbf222222222ffb......................................................
        ............bff222222222222222ff222222f222ffd...............................dfffeddddbcfbb22ff222222222ff.......................................................
        .............dcff22222222222222ff22222f222fc..................................bffffcfffcbf22fff2222222ffc.......................................................
        ...............bcff2222222222222ff2222f22ffd...................................dbccfccddf22f2ff2222222ffc.......................................................
        .................bfff222222222222f22222ffcd............................................2f22f2222222222ffd.......................................................
        ..................dcff222222222222f2222fb..............................................22222222222222ffc........................................................
        ....................cff22222222222ff222fb..............................................2f22222222222ffc.........................................................
        .....................cff22222222222ff222f..............................................bf2222222222fffb.........................................................
        .....................dfff22222222222f222fd..............................................cf22222222fffc..........................................................
        ......................dfff22222222222f22fb..............................................dfff2222ffffc...........................................................
        .......................dfff2222222222ff2fc................................................cffffffffd............................................................
        ........................dfff2222222222f2fc.................................................dcfffcd..............................................................
        .........................dfff222222222f2fc......................................................................................................................
        ..........................dcfff2222222fffb......................................................................................................................
        ............................bfffff2222fff.......................................................................................................................
        .............................dcfffffffffd.......................................................................................................................
        ...............................dbccffcb.........................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        `, SpriteKind.Enemy)
    animation.runImageAnimation(
    evil_elf,
    [img`
        ........................................dbbcccffffcccbbdd.......................................................................................................
        ....................................dbcffffffffffffffffffccbd...................................................................................................
        .................................dbcffffff2222222222222ffffffcd.................................................................................................
        ...............................bcffff2222222222222222222222fffffb...............................................................................................
        .............................bffff2222222222222222222222222222ffffb.............................................................................................
        ...........................cffff22222222222222222222222222222222fffcd...........................................................................................
        .........................bfffffffffff2222222222222222222222222222ffffb..........................................................................................
        .......................dcfff222222222e2ff2222222222222222222222222ffffc.........................................................................................
        ......................bfff222222222222222eff22222222222222222222222feffc........................................................................................
        .....................cffe2222222222222222222ff2222222222222222222222fefffd......................................................................................
        ...................dcffe2222222222222222222222ff222222222222222222222e2fffb.....................................................................................
        ..................dfff2222222222222222222222222ef22222222222222222222f22effb....................................................................................
        .................dffe2222222222222222222222222222ef2222222222222222222f22effc...................................................................................
        ................dffe222222222222222222222222222222ef222222222222222222f222effb..................................................................................
        ................ffe222222222222222222222222222222222f2222222222222222222222effb...........................dbbbbd................................................
        ...............cfe222eeffffffffffffce2222222222222222e22222222222222222f2222fffb.........................bffffffcd..............................................
        ..............bfe2cfffffff111111ffffffffe2222222222222ef2222222222222222e2222fffd......................dfffeeeefffb.............................................
        .............dffffff111111111111111111fffffe22222222222ef222222222222222f22222fff.....................bffe22efcccffc............................................
        .............cfff1111111111111111111111111ffff2222222222e222222222222222f22222effc...................bfe222eefccccffd...........................................
        ...........cff111111111111111111111111111111ffff222222222e222222222222222e22222effc.................bfcceeefffffccffc...........................................
        .........dcf1111111111111111111111111111111111fffe22222eeef22222222222222f222222effd...............dfccccffcddbffceffd..........................................
        ........bff1111111111111111111111111111111111111fff22eeeeeef2222222222222f2222222fff...............ccccccffccccffffffcbdd.......................................
        .......cf11111111111111111111111111111111111111111ffeeeeeeeef222222222222f2222222effc.............cfffffffffffffffffffffffccbd..................................
        ......cf1111111111111111111111111111111111111111111fffeeeeeef2222222222222e2222222effd.........dcfffffffffffffffffffffffffffffccd...............................
        .....cf111111111111111111111111111111111111111111111fffeeeeeef222222222222f22222222fff......dcffffffffceeeebbbbbbbbbbeeeccffffffffcd............................
        ....cf1111ff111111111111111111111111111111111111111111ffeeeeefeef222222222fee222222effb...deffffffcebb1111111111111111eeeeeeecffffffcb..........................
        ...df111fff1111111111111111111111111111111111111111111fffeeeeefffff2222222feee222222fffddcfffffcee11111111111111111111eeeeeeeeeecffffffb........................
        ...ff1fff1111111111111111111111111111111111111111111111fffeeeeff77ff222222feeee22222effffffffeeeeee1111111111111111111111eeeeeeeeeeffffffd......................
        ..bfcff1111111111111111111111111111111111111111111111111fffeeef777eff22222feeeee2222ecfffffeeeeeeee1111111111111111111111eeeeeeeeeeeecffffcd....................
        ..ffff111111111111111111111111111111111111111111111111111ffeeff7777ff22222feeeeee222fffffeeeeeeee111111111111111111111111eeeeeeeeeeeeeecffffb...................
        .dff111111111111fffffffffffffff111111111111111111111111111ffcf77777efff222feeeeeee2fffffeeeeeeeee111111111111111111111111eeeeeeeeeeeeeeeeffffc..................
        .dff111111111fffffffffffffffffffff111111111111111111111111fff7777777ff2222feeeeeeeffffeeeeeeeeeee11111111111111111111111111eeeeeeeeeeeeeeeeffffd................
        .cf11111111fffffc777777777777ecffffff1111111111f1111111111fe77777777eff222feeeeeeffffeeeeeeeeeeee11111111111111111111111111eeeeeeeeeeeeeeeeeffffd...............
        bf11111111fffffc77777777777777777efffff111111111f11111111f77777777777ff222feeeeeffffeeeeeeeeeee1111111111111111111111111111eeeeeeeeeeeeeeeeeeffffd..............
        ff1111111ffffff777777777777777777eefffffff1111111ff11111f77777e777777ef222feeeeffffeeeeeeeeeeee1111111111111111111111111111eeeeeeeeeeeeeeeeeeeffffd.............
        f1111111ffffff777777777777777777cfcccccffff1111111ff111f777777e7777777ff22fceeffffeeeeeeeeeeeee1111111111111111111111111111eeeeeeeeeeeeeeeeeeeecffcd............
        f111111fffe77ec7777777777e77777ccccfe777effff111111ff1fe77777f77777777ff22feeffffeeeeeeeeeeeeeee111111111111111111111111111eeeeeeeeeeeeeeeeeeeeefffc............
        f111111ffe77777e7e777777e77777ecccfc777777cffff11111ffc77777ee77777777ff22feffffeeeeeeeeeeeeeeee111111111111111111111111111eeeeeeeeeeeeeeeeeeeeeefffb...........
        f111111fc777777e77e7777e77777fcccfc66677777effff1111ff777777f777777777cf22fffffeeeeeeeeeeeeeeeee111111111111111111111111111eeeeeeeeeeeeeeeeeeeeeeefffd..........
        f111111fe7777777e77ee6777777fcccffccc66677777efff1111f777777fffc777777ef2fffffeeeeeeeeeeeeeeeeee111111111111111111111111111eeeeeeeeeeeeeeeeeeeeeeeeffc..........
        f11111ffccfff777777777777777cfcffcfcffc66777777fff11fe7777e7f666c77777ef2ffffeeeeeeeeeeeeeeeeeeee11111111111111111111111111eeeeeeeeeeeeeeeeeeeeeeeefffd.........
        f11111ffcfccfc7777775efce77fcfcfb111d1efc777777ffff1f777777ff6666c7777ef2fffeeeeeeeeeeeeeeeeeeeee11111111111111111111111111eeeeeeeeeeeeeeeeeeeeeeeeeffc.........
        f11111ffcffcccf7777e7f7777fcccfe1111111dcc77777ccffff777777ee6666e7777efffffeeeeeeeeeeeeeeeeeeeee111111111111111111111111eeeeeeeeeeeeeeeeeeeeeeeeeeecfc.........
        ff1111fccfcfcccfe777ee777ecccffd1111111ddc77777cccffc7777777fffc6c7777effffeeeeeeeeeeeeeeeeeeeeee111111111111111111111111eeeeeeeeeeeeeeeeeeeeeeeeeeeeffc........
        bff111ffffcffcccc7e7ee777fcccfb1111111ecdbe777ecccffc7777777ffff677777efffeeeeeeeeeeeeeeeeeeeeeeeee1111111111111111111111eeeeeeeeeeeeeeeeeeeeeeeeeeeecffc.......
        .cf1111ffcfddfccccc7fe777cfcfcd111111dffddf777efcfcee7777777efff777777effeeeeeeeeeeeeeeeeeeeeeeeeee1111111111111111111111eeeeeeeeeeeeeeeeeeeeeeeeeeeeefffc......
        ..cff111fce11dfcccf7fe77cccffd1111111dffb1cc77effc77e7777777efff777777fffeeeeeeeeeeeeeeeeeeeeeeeeeeee11111111111111111eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeffffb.....
        ...cffffffd111bfccf7fc77cccfb11111111dffb1cc777fc777777777777fe7e7777effeeeeeeeeeeeeeeeeeeeeeeeeeeeee11111111111111111eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeefeffd....
        ....dcfffc11111bfcfefc7eccfe111111111dffdbe7777e7777777777777e77f7777ffeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee11111111111eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeefecfc....
        .......cfe111111bffcff6fcfe11111111111efee777777eee777777777ee77c777effeeeeeeeeeeeeeceeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeefebffd...
        .......cfb1111111bffffcffe111111111111dce77777effffff7777666e777f777ffeeeeeeeeeeeeeceeeeeeeeeeeeeeeeeeeeeeeeddddeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeebcfc...
        .......cfb11111111deffffd111111111111dce77777fffebecff777766f66cc77cfceeeeeeeeeeeceeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeebbff...
        .......cfb111111d11dfcfe111111111111dec77777ffebbd1dfff777777ecc77effeeeeeeeeeeefeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeebffb..
        .......cfbddddddd11bffccd11111111111df77777ffb1ded11fffc7777777777ffceeeeeeeeeefeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeebeefc..
        .......cfefffffffd1bffeebd111111111df77777efe111e1ddffff777777777effeeeeeeeeeeceeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeff..
        .......bfff77777efcbfc77cd11111111dbe77777ffd111bccfffffc77777777ffceeeeeeeeeceeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeffd.
        .......cfe777777777fcc77ee111d1111df77777ffed111effffffff7776777effeeeeeeeeeefeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeffb.
        ......dfe77777777777ef777ecedd11d1be7777effed11dfffffffff7777666ffceeeeeeeeefeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeecfc.
        ......cf77777777777777c7ec7ecebbeef77777ffffceecfffffffffe777cc6ffeeeeeeeeeefeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeefc.
        ......cf777777777777777fe7777feee7e7777cfeefffffffebbefbfc777efffceeeeeeeeecceeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeefc.
        .....dff77777777777777e777777f777777777fcddcfffffe34eecdfc77766ffeeeeeeeeeefeeeeeeeeeeecfceeeceeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeff.
        .....cff77777777777777e777776f77777777ffd11effffe34eeefdfc77766ffeeeeeeeeeefeeeeeeeeefceeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeff.
        .....fffc67777777777777777766f7777777cfb111bfcff33eefbebff77ecffffffffceeffffeeeeeeefeebeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeff.
        ....dfeff66677777777777777666f777777efc1111bcefedeeec111ffefffccceeeecfff2222ff2ffcceeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeff.
        ....bf7cfc666777777777777666fe77777efc11111eeef33eeefd1dffff77777777777eff2222f222feeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeefc.
        ....cf77ff66666777777777666ef777777ffbdd11bfeec33eeeebbbff777777777777777cf2222f22fceeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeecfc.
        ....ff77effc66666677777666ff77777effefffccfbeeed4eeeefbff77777777777777777eff222222fbeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeecfb.
        ....ff777efffc6666666666fff77777effbbfffffc3eeed4eeeeecfe777777777777777777ff222222ffceeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeffb.
        ....ff77777cffffffccfffffc77777cfcdddfffffedbeed4effffffc77ef777777777777777f22222222ffeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeffd.
        ....ff7777777effffffffcc67777effbd111fffffbd4ebdeed1dbff66fe7777777777777777ff222222f22fceeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeecfc..
        ....cfe77777777777777777777effcd1111dfffffbddb43c111dcffcfe77777777777777777cf222222f222fceeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeffb..
        ....dff7777777e77777777eeffffcbd1111bfffff333333cdddcfe7fc777777777777777777cf222222f2222feeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeff...
        .....ff7777777ecfffffffffebdbffebbbefc6ccf3bcfcebebcfc77f7777777777777777777cff22222222222feeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeceeeeffb...
        .....bff7777777777eeecebd1d11f77eeee77777fbc111effffc777f7777777777777777777cff22222222222feeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeefeeeefc....
        ......cfc7777777777777cbd1ddee77777777777fee11dbeffe7777f7777eccc77777777777fff2222222222222eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeefeeeffd....
        ......dffc7777777777777ecfffc777777cbcfc7eefddbfff77777efc6cf777777777777777fff2222222222222eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeefeecfd.....
        .......bffc677777777777777777777f77eb1ddcfceefffc77777efffcf777777777777777efff222222222222feeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeecfecfd......
        ........bffc6777777777777777777c7777fdddbecffff777777ffffffe777777777777777cfff2222222222222eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeffff........
        .........bfff677777777777777777f77777fefffffc777777cffffcff7777777777777777ffff22f22f22222f2eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeffc.........
        ..........bfff6777777777777777ee77cffffff77777777ffffccccff777777777e77776cfcff2ff22f22222f2eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeecfc..........
        ...........dfffc67777777777777cc77777777777777efffff77cccff7766ffffcfcc6ccffcf22ff2222222ff2eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeffc..........
        ............dcfffc677777777777efc777777777eeffffffc777ccfffc66cceeeecffffffccf2ff22f22222feeceeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeecffd..........
        ..............bfffcc66677777777fffffffffffffffff11f777ffffffccccebbbef77eeffccffffff2222ffeeeceeeeeeeeeeeeeeeeeeeeeeeeeebeeeeeeeeeeeeeeeeeeeeeeeeeffc...........
        ................bffffcc666666666ccfffffffffff111111fcef1111fcfffebbeee7777efffffcff2222ffffeeeceeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeefffd...........
        ..................bffffffccfcccccccfffffffff111fffffff1111fc777ceee77777777ffffffffff2fcdbffeeeceeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeecfeeeeeefffc............
        ....................dccffffffffffffffffff222f11ff1111f111ff7777ee7777777777ffccffcfccfcd..bffceecceeeeeeeeeeeeeeeeeeeeeeeceeeeeeeeeeeecfceeeeeecffcd............
        ........................dbccccccccbbf2222222f11f1111f1111fe7777777777777777ffccccccffc.....bfffeeeceeeeeeeeeeeeeeeeeeeeeeeccceeeeeeecffceeeeeeffffd.............
        ...................................cf2222222ffff1111f1111f7777777777777777ecffccccfcd.......dcffceeeeceeeeeeeeeeeeeeeeeeeeeecffffffffeeeeeeeeffffd..............
        ..................................bf2222222fffff11111111fc777777777777777ec7effffcd...........cfffceeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeecffffd...............
        ..................................f2222222ff22f111111111fc77777777777777ee777fd.................ffffceeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeefffff.................
        .................................df22222f22222f111111111fc7777777777777777777fd..................dfffffeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeefffffc..................
        .................................bf22222222222f111111111f7777777777777777777ec.....................dcfffffceeeeeeeeeeeeeeeeeeeeeeeeeeffffffcd...................
        .................................2f22222222222f111111111f6777777777777777777fc.......................dbffffffffceeeeeeeeeeeeeeeeecfffffffcd.....................
        .............dcccfccb............2222222222222f111111111f677777777777777777fcfd.........................dbffffffffffffffffffffffffffffcbd.......................
        ...........dcfffffffffb..........2f22222222222f111111111f6c777777777777777fc7fbddddd.......................dbcfffffffffffffffffffffbb...........................
        ..........cffff22222fffb.........2f22222222222f111111111fcc77777777777777e77efeeeeeefcb.........................dbbccfffffffccbbd...............................
        ........dcfff222222222ffb........bf22222222222f1111111111fcc7777777777777777ffbbbbbbbefc........................................................................
        .......dfff222222222222ffd.......dff2222222222ff111111111fcfc67777777777777ffebbbbbbefffb.......................................................................
        ......dfff22222222222222fc........cff222222222ff1111f1111ffffc66777777777efffebbbbbefcecc.......................................................................
        ......fff222222222222222ff.........cff22222222fff111ff111111fffcc66666ccfffeccceeeefceecc.......................................................................
        .....cff2222222222222f222fb.........cffffffffffff1111ff1111fff1ffffffffffefebbbcceffceefb.......................................................................
        ....dff2222222222222f2222fc........dffffffffffffff1111fff11fff111feeeeeeeeefebbbbffcccefd.......................................................................
        ....fff222222222222f22222fc.......df111111f11111ffff11fffffff1111feeeebbbebefebbbbfffffc........................................................................
        ...dff2222222222222ff222ffb......dff1111111111111ffffff111f111111feeeebbbbbbbcebbbbbecfbd.......................................................................
        ...cff2222222222222ff222ff......df11111111111111111fff11111111111fceeebbbbbbbeebbbbbbbffffc.....................................................................
        ...ff22222222222f22fcffffd......cf1111111111111111f11111111111111fceebbbbbbefffeebbbbbf222f2....................................................................
        ..dff222222222222fffdbbbd......cf111111111111ffff1f111111111111111febbbbbeffccfeebeeeef222222...................................................................
        ..df222222222222222fd..........ff11ff111ffffffceeff111111111111111febbbbefccccfebbbbef22222222..................................................................
        ..bf222fff2222222222fd........dfffffffffffe22eeddbf111111111111111fcbbbefeeccfceebbeff2222222fb.................................................................
        ..bf2f22222f222222222fb........bcbfffcccf2222eeedcf111111111111ff1ffbbefeeeecfeeeeecf222222222fd................................................................
        ..bf222222222222222222fb..........bd..bf2222eeeccf111111111111fff11febfeeeeeffeeeeff2222222222ffd...............................................................
        ..dff22222222222222222ffd............dfe222eeeefcf11111111111ffdcf11feceeeecfceeeff222222222222ffbd.............................................................
        ..df2222222222222222222ffd.....dbbd..cb11eeeeefcdf1111111111ffd.dff1fffeeecffccfff222222222222222ffcd...........................................................
        ..df22222222222222222222fc...dfffffcdc111deeeff.df111111111ff....dffcffffff22ff2bf22222222222222222ffb..........................................................
        ...f222222222222222222222fc..ff2222ffc111ddcefb.df11111111ffd.....dff22ff22222222ff22222222222222222ffc.........................................................
        ...cf222222222222222222222fdbf222222ffc1dddbfc..bf1111111ffb.......dcf2222222222222222222222222222222ffb........................................................
        ...bf222222222222222222222ff222222222ffcdddef...bf111111ffb..........cff2222222ff222222222222222222222ff........................................................
        ...df2222222222222222222222ff2222222222fbddfb...bff1111ffb...........dffff22222ff222ff2222f222222222222fc.......................................................
        ....ff2222222222222222222222f2222222222ffbbfd...bff111ffc.............fbeff2222ff22feef2222222222222222fc.......................................................
        ....bf2222222222222222222222fff222222222ffcc....bff11ffc..............bedbefff22ff2feeeef22f22222222222ffd......................................................
        .....cf2222222222222222222222f2ff22222222ffb....dff1ffcd..............dfdddbefffffffe2eeff2ff2222222222ffb......................................................
        ......f2222222222222222222222222f22222222ffd....dfffffd................ccddddeeffcbfe222effff22222222222fc......................................................
        ......bf2222222222222222222222f22f22222222fb.....ffffb.................dfbdbe222ecdfeee2effff22222222222fc......................................................
        .......cf22222222222222222f222222222222222fc.....cffc...................cffee2222fccbbdceffff22222222222fc......................................................
        ........cf22222222222222222f22222222222222ffd....dffd....................ffeee222e11111dfffff22222222222fc......................................................
        .........cf22222222222222222f2222222f22222ffd.....bd.....................dffeee22e111111ef2bf2222222222ffc......................................................
        ..........cf22222222222222222f2222222f22222fb.............................bffeee2b1111ddfc2222222222222ffc......................................................
        ...........cf22222222222222222f222222f22222fd..............................bfffeeddddddcfd2dbf222222222ffb......................................................
        ............bff222222222222222ff222222f222ffd...............................dfffeddddbcfbb22ff222222222ff.......................................................
        .............dcff22222222222222ff22222f222fc..................................bffffcfffcbf22fff2222222ffc.......................................................
        ...............bcff2222222222222ff2222f22ffd...................................dbccfccddf22f2ff2222222ffc.......................................................
        .................bfff222222222222f22222ffcd............................................2f22f2222222222ffd.......................................................
        ..................dcff222222222222f2222fb..............................................22222222222222ffc........................................................
        ....................cff22222222222ff222fb..............................................2f22222222222ffc.........................................................
        .....................cff22222222222ff222f..............................................bf2222222222fffb.........................................................
        .....................dfff22222222222f222fd..............................................cf22222222fffc..........................................................
        ......................dfff22222222222f22fb..............................................dfff2222ffffc...........................................................
        .......................dfff2222222222ff2fc................................................cffffffffd............................................................
        ........................dfff2222222222f2fc.................................................dcfffcd..............................................................
        .........................dfff222222222f2fc......................................................................................................................
        ..........................dcfff2222222fffb......................................................................................................................
        ............................bfffff2222fff.......................................................................................................................
        .............................dcfffffffffd.......................................................................................................................
        ...............................dbccffcb.........................................................................................................................
        `],
    500,
    true
    )
    evil_elf.setPosition(otherSprite.x + 0, otherSprite.y - 10)
    evil_elf.setStayInScreen(true)
    evil_elf.setBounceOnWall(true)
    animation.runMovementAnimation(
    evil_elf,
    animation.animationPresets(animation.easeUp),
    500,
    false
    )
    evil_elf.follow(Hops_and_Paw, 50)
    evil_elf.setScale(0.145, ScaleAnchor.Middle)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Fireball, function (sprite, otherSprite) {
    info.changeLifeBy(-2)
    otherSprite.destroy()
})
function startLevel () {
    if (current_level == 0) {
        tiles.setTilemap(tilemap`level3`)
    } else if (current_level == 1) {
        tiles.setTilemap(tilemap`level2`)
    } else if (current_level == 2) {
        tiles.setTilemap(tilemap`level1`)
    } else if (current_level == 3) {
        tiles.setTilemap(tilemap`level1`)
        grinch = sprites.create(img`
            ..............................
            ..............................
            ..............................
            ..............................
            ..............................
            .................ffffff.......
            ...............ff222222f......
            .............ff222222ff1f.....
            ............f2222222f..f......
            ..........ff222222222ff.......
            .........f1222222222221f......
            ..........f11111111111f.......
            ...........ff777fff777f.......
            ...........f5f7f557777f.......
            ...........f52f525777f........
            ...........f777777f77ff.......
            ..........fff7ffff77f12ff.....
            .........f222f77777f12222f....
            .........f2222fffff122222f....
            ........f2222f2211122f2222f...
            ........f11fff2222222fff11f...
            ........f777ff2222222ff777f...
            ........f777ff2222222ff777f...
            .........fff.f1111111f.fff....
            ............f777777777f.......
            ...........f77777f77777f......
            ........f.ff7777f.f7777ff.f...
            .......f7f77777f...f77777f7f..
            .......f7777777f...f7777777f..
            .......fffffffff...fffffffff..
            `, SpriteKind.Boss)
        grinch.changeScale(3, ScaleAnchor.Middle)
        tiles.placeOnRandomTile(grinch, assets.tile`myTile0`)
        for (let value of tiles.getTilesByType(assets.tile`myTile0`)) {
            tiles.setTileAt(value, assets.tile`tile0`)
        }
        mySprite3 = sprites.create(img`
            ............22222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222............
            ............22222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222............
            ............22222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222............
            ............22222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222............
            ............22222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222............
            ............22222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222............
            ............22222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222............
            ............22222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222............
            ............22222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222............
            ............22222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222............
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ..............................................................................................................................3.............
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            ............................................................................................................................................
            `, SpriteKind.Healthbar)
        mySprite3.setFlag(SpriteFlag.RelativeToCamera, true)
        mySprite3.setPosition(95, 71)
        strikes = 0
    } else {
        game.gameOver(true)
    }
    tiles.placeOnRandomTile(Hops_and_Paw, assets.tile`tile6`)
    for (let value of tiles.getTilesByType(assets.tile`tile6`)) {
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    scene.cameraFollowSprite(Hops_and_Paw)
    info.setLife(5)
    for (let value2 of sprites.allOfKind(SpriteKind.Enemy)) {
        value2.destroy()
    }
    for (let value3 of sprites.allOfKind(SpriteKind.Coin)) {
        value3.destroy()
    }
    for (let value4 of sprites.allOfKind(SpriteKind.Flower)) {
        value4.destroy()
    }
    for (let value5 of tiles.getTilesByType(assets.tile`tile4`)) {
        flower = sprites.create(img`
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . f f f f f f f . . . . 
            . . . . f 5 5 5 5 5 5 5 f . . . 
            . . . f 5 5 4 4 4 4 5 5 5 f . . 
            . . f 5 5 5 5 5 5 5 5 5 5 5 f . 
            . . f 5 4 5 5 5 5 5 5 5 5 5 f . 
            . . f 5 4 5 5 5 5 5 5 5 5 5 f . 
            . . f 5 4 5 5 5 5 5 5 5 5 5 f . 
            . . f 5 4 5 5 5 5 5 5 5 5 5 f . 
            . . f 5 4 5 5 5 5 5 5 5 5 5 f . 
            . . f 5 4 5 5 5 5 5 5 5 5 5 f . 
            . . . f 5 5 4 4 5 5 5 5 5 f . . 
            . . . . f 5 5 5 5 5 5 5 f . . . 
            . . . . . f f f f f f f . . . . 
            . . . . . . . . . . . . . . . . 
            `, SpriteKind.Coin)
        animation.runImageAnimation(
        flower,
        [img`
            . . . . . . . . f f f f f . . . 
            . . . . . . f f 1 1 2 2 1 f . . 
            . . . . . f 2 2 1 d 2 2 1 f . . 
            . . . . f 1 3 2 1 1 2 3 1 1 f . 
            . . . . f 1 2 2 1 f 3 2 1 d f . 
            . . . . f d 2 f f . f 2 1 1 f . 
            . . . . . f f . . . f 2 d 1 f . 
            . . . . . . . . . f 1 2 1 f . . 
            . . . . . . . . f 1 d 3 1 f . . 
            . . . . . . . f 2 1 1 2 f . . . 
            . . . . . . f 2 3 d 1 f . . . . 
            . . . . . f 1 2 2 1 f . . . . . 
            . . . . f 1 1 3 2 f . . . . . . 
            . . . f 2 d 1 2 f . . . . . . . 
            . . . f 3 1 f f . . . . . . . . 
            . . . . f f . . . . . . . . . . 
            `,img`
            . . . . . . . f f f f f . . . . 
            . . . . . f f 1 1 2 2 1 f . . . 
            . . . . f 2 2 1 d 2 2 1 f . . . 
            . . . f 1 3 2 1 1 2 3 1 f . . . 
            . . . f 1 2 2 1 f 3 2 1 f . . . 
            . . . f d 2 f f . f 2 1 f . . . 
            . . . . f f . . . f 2 d f . . . 
            . . . . . . . . f 1 2 1 f . . . 
            . . . . . . . f 1 d 3 1 f . . . 
            . . . . . . f 2 1 1 2 f . . . . 
            . . . . . f 2 3 d 1 f . . . . . 
            . . . . f 1 2 2 1 f . . . . . . 
            . . . f 1 1 3 2 f . . . . . . . 
            . . . f d 1 2 f . . . . . . . . 
            . . . f 1 f f . . . . . . . . . 
            . . . f f . . . . . . . . . . . 
            `,img`
            . . . . . . . f f f f f . . . . 
            . . . . . f f 1 1 2 2 f . . . . 
            . . . . f 2 2 1 d 2 2 f . . . . 
            . . . . f 3 2 1 1 2 3 f . . . . 
            . . . . f 2 2 1 f 3 2 f . . . . 
            . . . . f 2 f f . f 2 f . . . . 
            . . . . f f . . . f 2 f . . . . 
            . . . . . . . . f 1 2 f . . . . 
            . . . . . . . f 1 d 3 f . . . . 
            . . . . . . f 2 1 1 2 f . . . . 
            . . . . . f 2 3 d 1 f . . . . . 
            . . . . f 1 2 2 1 f . . . . . . 
            . . . . f 1 3 2 f . . . . . . . 
            . . . . f 1 2 f . . . . . . . . 
            . . . . f 1 f . . . . . . . . . 
            . . . . f f . . . . . . . . . . 
            `,img`
            . . . . . . . f f f f . . . . . 
            . . . . . f f 1 1 2 f . . . . . 
            . . . . . f 2 1 d 2 f . . . . . 
            . . . . . f 2 1 1 2 f . . . . . 
            . . . . . f 2 1 f 3 f . . . . . 
            . . . . . f f f . f f . . . . . 
            . . . . . . . . . f f . . . . . 
            . . . . . . . . f 1 f . . . . . 
            . . . . . . . f 1 d f . . . . . 
            . . . . . . f 2 1 1 f . . . . . 
            . . . . . f 2 3 d 1 f . . . . . 
            . . . . . f 2 2 1 f . . . . . . 
            . . . . . f 3 2 f . . . . . . . 
            . . . . . f 2 f . . . . . . . . 
            . . . . . f f . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            `,img`
            . . . . . . f f f . . . . . . . 
            . . . . . f 1 1 f . . . . . . . 
            . . . . . f 1 d f . . . . . . . 
            . . . . . f 1 1 f . . . . . . . 
            . . . . . f 1 f f . . . . . . . 
            . . . . . f f . f . . . . . . . 
            . . . . . . . . f . . . . . . . 
            . . . . . . . f f . . . . . . . 
            . . . . . . f 1 f . . . . . . . 
            . . . . . f 2 1 f . . . . . . . 
            . . . . . f 3 d f . . . . . . . 
            . . . . . f 2 1 f . . . . . . . 
            . . . . . f 2 f . . . . . . . . 
            . . . . . f f . . . . . . . . . 
            . . . . . f . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            `,img`
            . . . . . . f f f . . . . . . . 
            . . . . . . f 1 f . . . . . . . 
            . . . . . . f d f . . . . . . . 
            . . . . . . f 1 f . . . . . . . 
            . . . . . . f f f . . . . . . . 
            . . . . . . f . f . . . . . . . 
            . . . . . . . . f . . . . . . . 
            . . . . . . . f f . . . . . . . 
            . . . . . . f 1 f . . . . . . . 
            . . . . . . f 1 f . . . . . . . 
            . . . . . . f d f . . . . . . . 
            . . . . . . f 1 f . . . . . . . 
            . . . . . . f f . . . . . . . . 
            . . . . . . f . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            `,img`
            . . . . . . f f f . . . . . . . 
            . . . . . . f 1 f . . . . . . . 
            . . . . . . f d f . . . . . . . 
            . . . . . . f 1 f . . . . . . . 
            . . . . . . f f f . . . . . . . 
            . . . . . . f . f . . . . . . . 
            . . . . . . f . . . . . . . . . 
            . . . . . . f f . . . . . . . . 
            . . . . . . f 1 f . . . . . . . 
            . . . . . . f 1 f . . . . . . . 
            . . . . . . f d f . . . . . . . 
            . . . . . . f 1 f . . . . . . . 
            . . . . . . . f f . . . . . . . 
            . . . . . . . . f . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            `,img`
            . . . . . . f f f . . . . . . . 
            . . . . . . f 1 1 f . . . . . . 
            . . . . . . f d 1 f . . . . . . 
            . . . . . . f 1 1 f . . . . . . 
            . . . . . . f f 1 f . . . . . . 
            . . . . . . f . f f . . . . . . 
            . . . . . . f . . . . . . . . . 
            . . . . . . f f . . . . . . . . 
            . . . . . . f 1 f . . . . . . . 
            . . . . . . f 1 2 f . . . . . . 
            . . . . . . f d 3 f . . . . . . 
            . . . . . . f 1 2 f . . . . . . 
            . . . . . . . f 2 f . . . . . . 
            . . . . . . . . f f . . . . . . 
            . . . . . . . . . f . . . . . . 
            . . . . . . . . . . . . . . . . 
            `,img`
            . . . . . f f f f . . . . . . . 
            . . . . . f 2 1 1 f f . . . . . 
            . . . . . f 2 d 1 2 f . . . . . 
            . . . . . f 2 1 1 2 f . . . . . 
            . . . . . f 3 f 1 2 f . . . . . 
            . . . . . f f . f f f . . . . . 
            . . . . . f f . . . . . . . . . 
            . . . . . f 1 f . . . . . . . . 
            . . . . . f d 1 f . . . . . . . 
            . . . . . f 1 1 2 f . . . . . . 
            . . . . . f 1 d 3 2 f . . . . . 
            . . . . . . f 1 2 2 f . . . . . 
            . . . . . . . f 2 3 f . . . . . 
            . . . . . . . . f 2 f . . . . . 
            . . . . . . . . . f f . . . . . 
            . . . . . . . . . . . . . . . . 
            `,img`
            . . . . f f f f f . . . . . . . 
            . . . . f 2 2 1 1 f f . . . . . 
            . . . . f 2 2 d 1 2 2 f . . . . 
            . . . . f 3 2 1 1 2 3 f . . . . 
            . . . . f 2 3 f 1 2 2 f . . . . 
            . . . . f 2 f . f f 2 f . . . . 
            . . . . f 2 f . . . f f . . . . 
            . . . . f 2 1 f . . . . . . . . 
            . . . . f 3 d 1 f . . . . . . . 
            . . . . f 2 1 1 2 f . . . . . . 
            . . . . . f 1 d 3 2 f . . . . . 
            . . . . . . f 1 2 2 1 f . . . . 
            . . . . . . . f 2 3 1 f . . . . 
            . . . . . . . . f 2 1 f . . . . 
            . . . . . . . . . f 1 f . . . . 
            . . . . . . . . . . f f . . . . 
            `,img`
            . . . . f f f f f . . . . . . . 
            . . . f 1 2 2 1 1 f f . . . . . 
            . . . f 1 2 2 d 1 2 2 f . . . . 
            . . . f 1 3 2 1 1 2 3 1 f . . . 
            . . . f 1 2 3 f 1 2 2 1 f . . . 
            . . . f 1 2 f . f f 2 d f . . . 
            . . . f d 2 f . . . f f . . . . 
            . . . f 1 2 1 f . . . . . . . . 
            . . . f 1 3 d 1 f . . . . . . . 
            . . . . f 2 1 1 2 f . . . . . . 
            . . . . . f 1 d 3 2 f . . . . . 
            . . . . . . f 1 2 2 1 f . . . . 
            . . . . . . . f 2 3 1 1 f . . . 
            . . . . . . . . f 2 1 d f . . . 
            . . . . . . . . . f f 1 f . . . 
            . . . . . . . . . . . f f . . . 
            `,img`
            . . . . f f f f f . . . . . . . 
            . . . f 1 2 2 1 1 f f . . . . . 
            . . . f 1 2 2 d 1 2 2 f . . . . 
            . . f 1 1 3 2 1 1 2 3 1 f . . . 
            . . f d 1 2 3 f 1 2 2 1 f . . . 
            . . f 1 1 2 f . f f 2 d f . . . 
            . . f 1 d 2 f . . . f f . . . . 
            . . . f 1 2 1 f . . . . . . . . 
            . . . f 1 3 d 1 f . . . . . . . 
            . . . . f 2 1 1 2 f . . . . . . 
            . . . . . f 1 d 3 2 f . . . . . 
            . . . . . . f 1 2 2 1 f . . . . 
            . . . . . . . f 2 3 1 1 f . . . 
            . . . . . . . . f 2 1 d 2 f . . 
            . . . . . . . . . f f 1 3 f . . 
            . . . . . . . . . . . f f . . . 
            `,img`
            . . . . f f f f f . . . . . . . 
            . . . f 1 2 2 1 1 f f . . . . . 
            . . . f 1 2 2 d 1 2 2 f . . . . 
            . . . f 1 3 2 1 1 2 3 1 f . . . 
            . . . f 1 2 3 f 1 2 2 1 f . . . 
            . . . f 1 2 f . f f 2 d f . . . 
            . . . f d 2 f . . . f f . . . . 
            . . . f 1 2 1 f . . . . . . . . 
            . . . f 1 3 d 1 f . . . . . . . 
            . . . . f 2 1 1 2 f . . . . . . 
            . . . . . f 1 d 3 2 f . . . . . 
            . . . . . . f 1 2 2 1 f . . . . 
            . . . . . . . f 2 3 1 1 f . . . 
            . . . . . . . . f 2 1 d f . . . 
            . . . . . . . . . f f 1 f . . . 
            . . . . . . . . . . . f f . . . 
            `,img`
            . . . . f f f f f . . . . . . . 
            . . . . f 2 2 1 1 f f . . . . . 
            . . . . f 2 2 d 1 2 2 f . . . . 
            . . . . f 3 2 1 1 2 3 f . . . . 
            . . . . f 2 3 f 1 2 2 f . . . . 
            . . . . f 2 f . f f 2 f . . . . 
            . . . . f 2 f . . . f f . . . . 
            . . . . f 2 1 f . . . . . . . . 
            . . . . f 3 d 1 f . . . . . . . 
            . . . . f 2 1 1 2 f . . . . . . 
            . . . . . f 1 d 3 2 f . . . . . 
            . . . . . . f 1 2 2 1 f . . . . 
            . . . . . . . f 2 3 1 f . . . . 
            . . . . . . . . f 2 1 f . . . . 
            . . . . . . . . . f 1 f . . . . 
            . . . . . . . . . . f f . . . . 
            `,img`
            . . . . . f f f f . . . . . . . 
            . . . . . f 2 1 1 f f . . . . . 
            . . . . . f 2 d 1 2 f . . . . . 
            . . . . . f 2 1 1 2 f . . . . . 
            . . . . . f 3 f 1 2 f . . . . . 
            . . . . . f f . f f f . . . . . 
            . . . . . f f . . . . . . . . . 
            . . . . . f 1 f . . . . . . . . 
            . . . . . f d 1 f . . . . . . . 
            . . . . . f 1 1 2 f . . . . . . 
            . . . . . f 1 d 3 2 f . . . . . 
            . . . . . . f 1 2 2 f . . . . . 
            . . . . . . . f 2 3 f . . . . . 
            . . . . . . . . f 2 f . . . . . 
            . . . . . . . . . f f . . . . . 
            . . . . . . . . . . . . . . . . 
            `,img`
            . . . . . . f f f . . . . . . . 
            . . . . . . f 1 1 f . . . . . . 
            . . . . . . f d 1 f . . . . . . 
            . . . . . . f 1 1 f . . . . . . 
            . . . . . . f f 1 f . . . . . . 
            . . . . . . f . f f . . . . . . 
            . . . . . . f . . . . . . . . . 
            . . . . . . f f . . . . . . . . 
            . . . . . . f 1 f . . . . . . . 
            . . . . . . f 1 2 f . . . . . . 
            . . . . . . f d 3 f . . . . . . 
            . . . . . . f 1 2 f . . . . . . 
            . . . . . . . f 2 f . . . . . . 
            . . . . . . . . f f . . . . . . 
            . . . . . . . . . f . . . . . . 
            . . . . . . . . . . . . . . . . 
            `,img`
            . . . . . . f f f . . . . . . . 
            . . . . . . f 1 f . . . . . . . 
            . . . . . . f d f . . . . . . . 
            . . . . . . f 1 f . . . . . . . 
            . . . . . . f f f . . . . . . . 
            . . . . . . f . f . . . . . . . 
            . . . . . . f . . . . . . . . . 
            . . . . . . f f . . . . . . . . 
            . . . . . . f 1 f . . . . . . . 
            . . . . . . f 1 f . . . . . . . 
            . . . . . . f d f . . . . . . . 
            . . . . . . f 1 f . . . . . . . 
            . . . . . . . f f . . . . . . . 
            . . . . . . . . f . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            `,img`
            . . . . . . . f f f . . . . . . 
            . . . . . . . f 1 f . . . . . . 
            . . . . . . . f d f . . . . . . 
            . . . . . . . f 1 f . . . . . . 
            . . . . . . . f f f . . . . . . 
            . . . . . . . f . f . . . . . . 
            . . . . . . . . . f . . . . . . 
            . . . . . . . . f f . . . . . . 
            . . . . . . . f 1 f . . . . . . 
            . . . . . . . f 1 f . . . . . . 
            . . . . . . . f d f . . . . . . 
            . . . . . . . f 1 f . . . . . . 
            . . . . . . . f f . . . . . . . 
            . . . . . . . f . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            `,img`
            . . . . . . . . f f f . . . . . 
            . . . . . . . f 1 1 f . . . . . 
            . . . . . . . f 1 d f . . . . . 
            . . . . . . . f 1 1 f . . . . . 
            . . . . . . . f 1 f f . . . . . 
            . . . . . . . f f . f . . . . . 
            . . . . . . . . . . f . . . . . 
            . . . . . . . . . f f . . . . . 
            . . . . . . . . f 1 f . . . . . 
            . . . . . . . f 2 1 f . . . . . 
            . . . . . . . f 3 d f . . . . . 
            . . . . . . . f 2 1 f . . . . . 
            . . . . . . . f 2 f . . . . . . 
            . . . . . . . f f . . . . . . . 
            . . . . . . . f . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            `,img`
            . . . . . . . . f f f f . . . . 
            . . . . . . f f 1 1 2 f . . . . 
            . . . . . . f 2 1 d 2 f . . . . 
            . . . . . . f 2 1 1 2 f . . . . 
            . . . . . . f 2 1 f 3 f . . . . 
            . . . . . . f f f . f f . . . . 
            . . . . . . . . . . f f . . . . 
            . . . . . . . . . f 1 f . . . . 
            . . . . . . . . f 1 d f . . . . 
            . . . . . . . f 2 1 1 f . . . . 
            . . . . . . f 2 3 d 1 f . . . . 
            . . . . . . f 2 2 1 f . . . . . 
            . . . . . . f 3 2 f . . . . . . 
            . . . . . . f 2 f . . . . . . . 
            . . . . . . f f . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            `,img`
            . . . . . . . f f f f f . . . . 
            . . . . . f f 1 1 2 2 f . . . . 
            . . . . f 2 2 1 d 2 2 f . . . . 
            . . . . f 3 2 1 1 2 3 f . . . . 
            . . . . f 2 2 1 f 3 2 f . . . . 
            . . . . f 2 f f . f 2 f . . . . 
            . . . . f f . . . f 2 f . . . . 
            . . . . . . . . f 1 2 f . . . . 
            . . . . . . . f 1 d 3 f . . . . 
            . . . . . . f 2 1 1 2 f . . . . 
            . . . . . f 2 3 d 1 f . . . . . 
            . . . . f 1 2 2 1 f . . . . . . 
            . . . . f 1 3 2 f . . . . . . . 
            . . . . f 1 2 f . . . . . . . . 
            . . . . f 1 f . . . . . . . . . 
            . . . . f f . . . . . . . . . . 
            `,img`
            . . . . . . . f f f f f . . . . 
            . . . . . f f 1 1 2 2 1 f . . . 
            . . . . f 2 2 1 d 2 2 1 f . . . 
            . . . f 1 3 2 1 1 2 3 1 f . . . 
            . . . f 1 2 2 1 f 3 2 1 f . . . 
            . . . f d 2 f f . f 2 1 f . . . 
            . . . . f f . . . f 2 d f . . . 
            . . . . . . . . f 1 2 1 f . . . 
            . . . . . . . f 1 d 3 1 f . . . 
            . . . . . . f 2 1 1 2 f . . . . 
            . . . . . f 2 3 d 1 f . . . . . 
            . . . . f 1 2 2 1 f . . . . . . 
            . . . f 1 1 3 2 f . . . . . . . 
            . . . f d 1 2 f . . . . . . . . 
            . . . f 1 f f . . . . . . . . . 
            . . . f f . . . . . . . . . . . 
            `],
        100,
        true
        )
        tiles.placeOnTile(flower, value5)
        tiles.setTileAt(value5, assets.tile`transparency16`)
    }
    for (let value6 of tiles.getTilesByType(assets.tile`tile5`)) {
        flower = sprites.create(img`
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . 7 7 . . . . . . 7 7 . . . 
            . . . 7 7 7 . . . . 7 7 7 . . . 
            . . . 7 7 7 7 . . 7 7 7 7 . . . 
            . . . 7 7 7 7 7 7 7 7 7 7 . . . 
            . . 2 2 2 2 2 7 7 2 2 2 2 2 . . 
            . . 2 2 2 2 7 7 7 7 2 2 2 2 . . 
            . . . 2 2 2 7 2 2 7 2 2 2 . . . 
            . . . 2 2 7 7 2 2 7 7 2 2 . . . 
            . . . 2 2 7 2 2 2 2 7 2 2 . . . 
            . . . 2 2 7 2 2 2 2 7 2 2 . . . 
            . . . 2 2 7 2 2 2 2 7 2 2 . . . 
            . . . 2 2 7 2 2 2 2 7 2 2 . . . 
            . . . 2 7 7 2 2 2 2 7 7 2 . . . 
            `, SpriteKind.Flower)
        tiles.placeOnTile(flower, value6)
        tiles.setTileAt(value6, assets.tile`transparency16`)
    }
    for (let value7 of tiles.getTilesByType(assets.tile`tile5`)) {
        fireball = sprites.create(img`
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . 5 . . . . . . . . 
            . . . . 5 5 2 5 5 4 5 5 . . . . 
            . . . . . 4 4 4 4 2 4 . . . . . 
            . . . 5 4 4 2 2 2 2 4 5 . . . . 
            . . . 5 4 . 2 8 2 8 4 2 . . . . 
            . . . 5 5 . 2 8 8 2 4 5 . . . . 
            . . . 2 5 2 2 8 2 4 4 5 . . . . 
            . . . . 5 4 2 2 2 4 5 . . . . . 
            . . . . . . 4 . 4 4 5 . . . . . 
            . . . 5 . 5 5 5 4 5 5 . . . . . 
            . . . . . . . 2 5 5 . . . . . . 
            . . . . . . . . . . . . . 5 . . 
            . . . . . . . . . . . . . . . . 
            `, SpriteKind.Fireball)
        tiles.placeOnTile(fireball, value7)
        tiles.setTileAt(value7, assets.tile`transparency16`)
        animation.runMovementAnimation(
        fireball,
        "c 0 -100 0 100 0 0",
        2000,
        true
        )
        fireball.startEffect(effects.fire)
    }
}
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    otherSprite.destroy()
    if (Hops_and_Paw.y < otherSprite.y) {
        info.changeScoreBy(3)
    } else {
        info.changeLifeBy(-1)
    }
})
let fireball: Sprite = null
let flower: Sprite = null
let mySprite3: Sprite = null
let grinch: Sprite = null
let evil_elf: Sprite = null
let Candycane: Sprite = null
let ammo = 0
let strikes = 0
let Ammoclip: Sprite = null
let Hops_and_Paw: Sprite = null
let current_level = 0
scene.setBackgroundColor(9)
scene.setBackgroundImage(img`
    111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111f111111111111111111111111
    f1111111111111111111111ff111111111111111111111111f111111111111111111111ff11111111111111111ff11111111111111111111ff11111111111111111111ff11111111111111111111111f
    ff11111111111111111111fff11111111111111111111111fff1111111111111111111fff11111111111111111ff1111111111111111111fff1111111111111111111ffff111111111111111111111ff
    1fff1111111111111111ff66ff111111111111111111111ff6ff11111111111111111ff1f1111111111111111ffff11111111111111111fffff11111111111111111fffff1111111111111111111fff1
    111ffff11111111111fff6166ff1111111111111111111ff666ffff111111111111fff11ff11111111111111ffffff11111111111111ff1661fff111111111111111f166ff1111111111111111fff111
    111111fffffffffffff11616611ffff1111111111111fff61661111fffffffffffff66111fff11111111111f116611fff1111111ffff11616611fff11111111111ff161661ff1111111111111ff66111
    111111111116611111111666611111ffffffffffffff1116166111111116611111161661111ffffffffffff116166111ffffffff111111616611111ffffffffffff116166111ff1111111111ff616611
    1111111111616611111116666111111111166111111111166661111111616611111616611111111661111111161661111116611111111166661111111116611111111666611111ffffffffff11616611
    1111111111616611111112222111111111616611111111166661111111616611111666611111116166111111166661111161661111111166661111111161661111111666611111111166111111666611
    1111111111666611111122222211111111616611111111122221111111666611111666611111116166111111166661111161661111111122221111111161661111111222211111111616611111666611
    1111111111666611111121222211111111666611111111222222111111666611111222211111116666111111122221111166661111111222222111111166661111112222221111111616611111222211
    1111111111777711111121222211111111666611111111212222111111777711112222221111116666111111222222111166661111111212222111111166661111112122221111111666611112222221
    1111111117777771111121222211111111777711111111212222111117777771112122221111117777111111212222111177771111111212222111111177771111112122221111111666611112122221
    1111111117177771111112122111111117777771111111212222111117177771112122221111177777711111212222111777777111111212222111111777777111112122221111111777711112122221
    1111111117177771111112222111111117177771111111121221111117177771112122221111171777711111212222111717777111111121221111111717777111111212211111117777771112122221
    1111111117177771111111221111111117177771111111122221111117177771111212211111171777711111121221111717777111111122221111111717777111111222211111117177771111212211
    1111111111717711111111111111111117177771111111112211111111717711111222211111171777711111122221111717777111111112211111111717777111111122111111117177771111222211
    1111111111777711111111111111111111717711111111111111111111777711111122111111117177111111112211111171771111111111111111111171771111111111111111117177771111122111
    1111111111177111111111111111111111777711111111111111111111177111111111111111117777111111111111111177771111111111111111111177771111111111111111111717711111111111
    11111111111111111dddd111111111111117711111111111111111111dddd111111111111111111771111111111111111dd77111111111111111111111177111111111111dddd1111777711111111111
    11111111111ddddddddddd11111111111111111111111111111ddddddddddd11111111111111111111111111111ddddddddddd11111111111111111111111111111ddddddddddd111177111111111111
    11111111dddddddddddddd11111111111111111111111111dddddddddddddd11111111111111111111111111dddddddddddddd11111111111111111111111111dddddddddddddd111111111111111111
    111111dddddddddddddddd111111111111111111111111dddddddddddddddd111111111111111111111111dddddddddddddddd111111111111111111111111dddddddddddddddd111111111111111111
    11111ddddddddddddddddd11111111111111111111111ddddddddddddddddd11111111111111111111111ddddddddddddddddd11111111111111111111111ddddddddddddddddd111111111111111111
    11111ddddddddddddddddd11111111111111111111111ddddddddddddddddd11111111111111111111111ddddddddddddddddd11111111111111111111111ddddddddddddddddd111111111111111111
    1111ddddddddddddddddddd111111111111111111111ddddddddddddddddddd111111111111111111111ddddddddddddddddddd111111111111111111111ddddddddddddddddddd11111111111111111
    1111ddddddddddddddddddd111111111111111111111ddddddddddddddddddd111111111111111111111ddddddddddddddddddd111111111111111111111ddddddddddddddddddd11111111111111111
    111dddddddddddddddddddd111111ddd11111111111dddddddddddddddddddd111111ddd11111111111dddddddddddddddddddd111111ddd11111111111dddddddddddddddddddd111111ddd11111111
    111dddddddddddddddddddd11111ddddd1111111111dddddddddddddddddddd11111ddddd1111111111dddddddddddddddddddd11111ddddd1111111111dddddddddddddddddddd11111ddddd1111111
    11ddddddddddddddddddddd11111ddddd111111111ddddddddddddddddddddd11111ddddd111111111ddddddddddddddddddddd11111ddddd111111111ddddddddddddddddddddd11111ddddd1111111
    11ddddddddddddddddddddd11111ddddd111111111ddddddddddddddddddddd11111ddddd111111111ddddddddddddddddddddd11111ddddd111111111ddddddddddddddddddddd11111ddddd1111111
    11ddddddddddddddddddddd11111dddddd11111111ddddddddddddddddddddd11111dddddd11111111ddddddddddddddddddddd11111dddddd11111111ddddddddddddddddddddd11111dddddd111111
    1dddddddddddddddddddddd11111dddddd1111111dddddddddddddddddddddd11111dddddd1111111dddddddddddddddddddddd11111dddddd1111111dddddddddddddddddddddd11111dddddd111111
    1dddddddddddddddddddddd11111dddddd1111111dddddddddddddddddddddd11111dddddd1111111dddddddddddddddddddddd11111dddddd1111111dddddddddddddddddddddd11111dddddd111111
    1dddddddddddddddddddddd1111ddddddd1111111dddddddddddddddddddddd1111ddddddd1111111dddddddddddddddddddddd1111ddddddd1111111dddddddddddddddddddddd1111ddddddd111111
    ddddddddddddddd6ddddddd1111ddddddd1111ddddddddddddddddd6ddddddd1111ddddddd1111ddddddddddddddddd6ddddddd1111ddddddd1111ddddddddddddddddd6ddddddd1111ddddddd1111dd
    dddddddddddddd66ddddddd1111ddddddd11dddddddddddddddddd66ddddddd1111ddddddd11dddddddddddddddddd66ddddddd1111ddddddd11dddddddddddddddddd66ddddddd1111ddddddd11dddd
    dddddddddddddd66ddddddd1111dddddddd1dddddddddddddddddd66ddddddd1111dddddddd1dddddddddddddddddd66ddddddd1111dddddddd1dddddddddddddddddd66ddddddd1111dddddddd1dddd
    ddddddddddddd6666dddddd1111dddddddddddddddddddddddddd6666dddddd1111dddddddddddddddddddddddddd6666dddddd1111dddddddddddddddddddddddddd6666dddddd1111ddddddddddddd
    ddddddddddd66666ddddddddddddddddddddddddddddddddddd66666ddddddddddddddddddddddddddddddddddd66666ddddddddddddddddddddddddddddddddddd66666dddddddddddddddddddddddd
    ddddddddddddd666ddddddddddddddd9999999ddddddddddddddd666ddddddddddddddd9999999ddddddddddddddd666ddddddddddddddd9999999ddddddddddddddd666ddddddddddddddd9999999dd
    dddddddddddd66666dddddddddddd99999999999dddddddddddd66666dddddddddddd99999999999dddddddddddd66666dddddddddddd99999999999dddddddddddd66666dddddddddddd99999999999
    9ddddddddddd6666666ddddddddd9999999999999ddddddddddd6666666ddddddddd9999999999999ddddddddddd6666666ddddddddd9999999999999ddddddddddd6666666ddddddddd999999999999
    999dddddddd666666ddddddddd99999999999999999dddddddd666666ddddddddd99999999999999999dddddddd666666ddddddddd99999999999999999dddddddd666666ddddddddd99999999999999
    9999ddddd666666666ddddddd9999999999999999999ddddd666666666ddddddd9999999999999999999ddddd666666666ddddddd9999999999999999999ddddd666666666ddddddd999999999999999
    99999dddddd66666666ddddd999999999999999999999dddddd66666666ddddd999999999999999999999dddddd66666666ddddd999999999999999999999dddddd66666666ddddd9999999999999999
    999999dd996666666dddddd99999999999999999999999dd996666666dddddd99999999999999999999999dd996666666dddddd99999999999999999999999dd996666666dddddd99999999999999999
    999999999999666666dddd996999999999999999999999999999666666dddd996999999999999999999999999999666666dddd996999999999999999999999999999666666dddd996999999999999999
    9999999999666666666dd99969999999999999999999999999666666666dd99969999999999999999999999999666666666dd99969999999999999999999999999666666666dd9996999999999999999
    9999999996666666666699966999999999999999999999999666666666669996699999999999999999999999966666666666999669999999999999999999999996666666666699966999999999999999
    9999999666666666669999996699999999999999999999966666666666999999669999999999999999999996666666666699999966999999999999999999999666666666669999996699999999999999
    9999999996666666669999966999999999999999999999999666666666999996699999999999999999999999966666666699999669999999999999999999999996666666669999966999999999999999
    9999999996666666999999666699999999999999999999999666666699999966669999999999999999999999966666669999996666999999999999999999999996666666999999666699999999999999
    9999999966966666666996666669999999999999999999996696666666699666666999999999999999999999669666666669966666699999999999999999999966966666666996666669999999999999
    9999999999666666666699966999999999996999999999999966666666669996699999999999699999999999996666666666999669999999999969999999999999666666666699966999999999996999
    9999999966666666666996666669999999996999999999996666666666699666666999999999699999999999666666666669966666699999999969999999999966666666666996666669999999996999
    9996999666666666666966666666999999966699999699966666666666696666666699999996669999969996666666666669666666669999999666999996999666666666666966666666999999966699
    9996699999666666666666666699999999996699999669999966666666666666669999999999669999966999996666666666666666999999999966999996699999666666666666666699999999996699
    9966999966666666666666666666999999966999996699996666666666666666666699999996699999669999666666666666666666669999999669999966999966666666666666666666999999966999
    9996699666666666666666666666699999666699999669966666666666666666666669999966669999966996666666666666666666666999996666999996699666666666666666666666699999666699
    9966666666666666666666666669999999966669996666666666666666666666666999999996666999666666666666666666666666699999999666699966666666666666666666666669999999966669
    9996666666666666666666666666699999666699999666666666666666666666666669999966669999966666666666666666666666666999996666999996666666666666666666666666699999666699
    9996666666666666666666666666669996666669999666666666666666666666666666999666666999966666666666666666666666666699966666699996666666666666666666666666669996666669
    9966666666666666666666666666999999666699996666666666666666666666666699999966669999666666666666666666666666669999996666999966666666666666666666666666999999666699
    9666666666666666666666666666669966666669966666666666666666666666666666996666666996666666666666666666666666666699666666699666666666666666666666666666669966666669
    9966666666666666666666666666666996666666996666666666666666666666666666699666666699666666666666666666666666666669966666669966666666666666666666666666666996666666
    9966666666666666666666666666669966666666996666666666666666666666666666996666666699666666666666666666666666666699666666669966666666666666666666666666669966666666
    6666666666666666666666666666666966666666666666666666666666666666666666696666666666666666666666666666666666666669666666666666666666666666666666666666666966666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    6666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666666
    `)
current_level = 0
Hops_and_Paw = sprites.create(img`
    . . . . d d . d . d d . d . . . 
    . . . . . . d . . . . d . . . . 
    . . . . . . . d d c . d c . . . 
    . . . . . . . . . c c 3 3 3 . . 
    . . . . . . . . . . 3 f 1 3 3 2 
    c . . . . . . . . . 3 f f 3 3 2 
    c . . . . . c c c c 3 3 3 3 3 . 
    c c . c c c 3 3 3 3 3 3 3 d . . 
    . c c 3 3 3 3 3 3 3 3 3 d d . . 
    . c c 3 3 3 3 3 3 3 3 3 d . . . 
    . . c 3 3 3 3 3 3 3 3 3 d . . . 
    . . c 3 3 d d d d 3 3 3 d . . . 
    . . c 3 d d d d d d c 3 3 . . . 
    . . c 3 . . c 3 . . . c 3 . . . 
    . . c 3 . . c 3 . . . c 3 . . . 
    . . f f . . f f . . . f f . . . 
    `, SpriteKind.Player)
controller.moveSprite(Hops_and_Paw, 80, 0)
Ammoclip = sprites.create(img`
    f f f f f f f f f f f f f f f f 
    f f . . f f f . . f f f . . f f 
    f . f f . f . f f . f . f f . f 
    f f f f . f f f f . f f f f . f 
    f f f . f f f f . f f f f . f f 
    f f . f f f f . f f f f . f f f 
    f . f f f f . f f f f . f f f f 
    f f f f f f f f f f f f f f f f 
    f f . . f f f . . f f f . . f f 
    f . f f . f . f f . f . f f . f 
    f f f f . f f f f . f f f f . f 
    f f f . f f f f . f f f f . f f 
    f f . f f f f . f f f f . f f f 
    f . f f f f . f f f f . f f f f 
    f f f f f f f f f f f f f f f f 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.counter)
Ammoclip.setPosition(9, 20)
Ammoclip.setFlag(SpriteFlag.RelativeToCamera, true)
strikes = 0
startLevel()
startLevel()
game.onUpdate(function () {
    if (Hops_and_Paw.vy < 0) {
        Hops_and_Paw.setImage(img`
            . . . . d d . d . d d . d . . . 
            . . . . . . d . . . . d . . . . 
            . . . . . . . . . c . . c 3 . . 
            . . . . . . . . . c c f 1 3 3 2 
            . . . . . . . . . . 3 f f 3 3 2 
            c . . . . . . . . . 3 3 3 3 3 . 
            c 3 . . . . c c c c 3 3 3 3 . . 
            . c . c c c 3 3 3 3 3 3 3 3 . . 
            . c c 3 3 3 3 3 3 3 3 3 d c 3 . 
            . c c 3 3 3 3 3 3 3 3 3 d f f . 
            . . c 3 3 3 3 3 3 3 3 3 d . . . 
            . . c 3 3 d d d d d d 3 3 3 . . 
            . . c 3 d d d d d . . . c 3 . . 
            . . c 3 . . c 3 . . . . f f . . 
            . . c 3 . . f f . . . . . . . . 
            . . f f . . . . . . . . . . . . 
            `)
    } else if (Hops_and_Paw.vy > 0) {
        Hops_and_Paw.setImage(img`
            . . . . d d . d . d d . d . . . 
            . . . . . . d . . . . d . . . . 
            c . . . . . . d d c . d c . . . 
            c c . . . . . . . c c 3 3 3 . . 
            . c c c c . . . . . 3 f 1 3 3 2 
            . c 3 3 3 c c . . . 3 f f 3 3 2 
            . c 3 3 3 3 3 c c c 3 3 3 3 3 . 
            . c 3 3 3 3 3 3 3 3 3 3 3 d . . 
            . c 3 3 3 3 3 3 3 3 3 3 d d . . 
            . . c 3 d d 3 3 3 3 3 3 d . . . 
            . . c 3 . d d 3 3 3 3 3 d . . . 
            . . c 3 . c d d d 3 3 3 d . . . 
            . . f f . c 3 d d d c 3 3 . . . 
            . . . . . f f . . . . c 3 . . . 
            . . . . . . . . . . . c 3 . . . 
            . . . . . . . . . . . f f . . . 
            `)
    } else if (Hops_and_Paw.x % 2 == 0) {
        Hops_and_Paw.setImage(img`
            . . . . d d . d . d d . d . . . 
            . . . . . . d . . . . d . . . . 
            . . . . . . . d d c . d c . . . 
            . . . . . . . . . c c 3 3 3 . . 
            . . . . . . . . . . 3 f 1 3 3 2 
            c . . . . . . . . . 3 f f 3 3 2 
            c . . . . . c c c c 3 3 3 3 3 . 
            c c . c c c 3 3 3 3 3 3 3 d . . 
            . c c 3 3 3 3 3 3 3 3 3 d d . . 
            . c c 3 3 3 3 3 3 3 3 3 d . . . 
            . . c 3 3 3 3 3 3 3 3 3 d . . . 
            . . c 3 3 d d d d 3 3 3 3 . . . 
            . . c 3 3 d d d d c c 3 3 3 . . 
            . . 3 c 3 3 . . . . c 3 . c 3 . 
            . c 3 . c 3 3 . . . c 3 . c 3 . 
            . f f . . f f . . . f f . f f . 
            `)
    } else {
        Hops_and_Paw.setImage(img`
            . . . . d d . d . d d . d . . . 
            . . . . . . d . . . . d . . . . 
            . . . . . . . d d c . d c . . . 
            . . . . . . . . . c c 3 3 3 . . 
            . . . . . . . . . . 3 f 1 3 3 2 
            c . . . . . . . . . 3 f f 3 3 2 
            c . . . . . c c c c 3 3 3 3 3 . 
            c c . c c c 3 3 3 3 3 3 3 d . . 
            . c c 3 3 3 3 3 3 3 3 3 d d . . 
            . c c 3 3 3 3 3 3 3 3 3 d . . . 
            . . c 3 3 3 3 3 3 3 3 3 d . . . 
            . . c 3 3 d d d d 3 3 3 3 . . . 
            . . c 3 3 d d d d c c 3 3 3 . . 
            . . 3 c 3 3 . . . . c 3 . c 3 . 
            . c 3 . c 3 3 . . . c 3 . c 3 . 
            . f f . . f f . . . f f . f f . 
            `)
    }
    if ((Hops_and_Paw.isHittingTile(CollisionDirection.Left) || Hops_and_Paw.isHittingTile(CollisionDirection.Right)) && Hops_and_Paw.vy >= 0) {
        Hops_and_Paw.vy = 0
        Hops_and_Paw.ay = 0
        Hops_and_Paw.setImage(img`
            . . . . 2 2 . . . . . . . . . . 
            . . . . 3 3 3 . . . . . . . . . 
            . . . 3 3 3 3 d d . . . . . . . 
            d . c 3 1 f 3 3 d d d d 3 3 3 f 
            . d d 3 f f 3 3 3 3 3 3 3 c c f 
            d . . c 3 3 3 3 3 3 3 3 c . . . 
            d . c c . . c 3 3 3 3 3 d . . . 
            . . d . . . c 3 3 3 3 d d . . . 
            d . d . . . c 3 3 3 3 d d 3 3 f 
            . d . . . . c 3 3 3 3 d d c c f 
            d . . . . . . c 3 3 3 d d . . . 
            d . . . . . . c 3 3 3 3 d . . . 
            . . . . . . . c 3 3 3 3 3 3 3 f 
            . . . . . . . . c c c c c c c f 
            . . . . . . . c c c . . . . . . 
            . . . . . c c c . . . . . . . . 
            `)
    } else {
        Hops_and_Paw.ay = 350
    }
    if (Hops_and_Paw.vx < 0 || Hops_and_Paw.isHittingTile(CollisionDirection.Left)) {
        Hops_and_Paw.image.flipX()
        Hops_and_Paw.setImage(Hops_and_Paw.image)
    }
})
