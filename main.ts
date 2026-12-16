namespace SpriteKind {
    export const Coin = SpriteKind.create()
    export const Flower = SpriteKind.create()
    export const Fireball = SpriteKind.create()
    export const weapon = SpriteKind.create()
    export const counter = SpriteKind.create()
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
    bee = sprites.create(img`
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
        `, SpriteKind.Enemy)
    animation.runImageAnimation(
    bee,
    [img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . f . . . . . . . . f . . f 
        . . . . . . . . . . . . . . . f 
        f . . . . . . . . . . . . . f f 
        f . . . . . . . . . . . . . f . 
        f . . . . . . . . . . . . . f . 
        f . . . . . . . . . . . . f f . 
        f f . . . . . . . . . . . f . . 
        . f . . . . . . . . . . f . . . 
        . f f . . . . . . . . f . . . . 
        . . f . . . . . . . f . . . . . 
        . . . f f . . f f f . . . . . . 
        . . . . f f f f . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . f . . . . . . . . . . . . . . 
        . f . . f . . . . . . . . . . . 
        . f f . . . . . . . . . f . . . 
        . . f . . . . . . . . . . . . . 
        . . f f . . . . . . . . . . f f 
        . . . f f . . . . . . . . . . f 
        . . . . f . . . . . . . . . f f 
        . . . . . f . . . . . . . . f . 
        . . . . . . f f . . . . . f f . 
        . . . . . . . f f f . . . f . . 
        . . . . . . . . . f f f f f . . 
        . . . . . . . . . . . . . . . . 
        `],
    100,
    true
    )
    bee.setPosition(otherSprite.x + 0, otherSprite.y - 10)
    bee.setStayInScreen(true)
    bee.setBounceOnWall(true)
    animation.runMovementAnimation(
    bee,
    animation.animationPresets(animation.easeUp),
    2000,
    false
    )
    bee.follow(Hops_and_Paw, 50)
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
    } else {
        game.gameOver(true)
    }
    tiles.placeOnRandomTile(Hops_and_Paw, assets.tile`tile6`)
    for (let value of tiles.getTilesByType(assets.tile`transparency16`)) {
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
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . 3 a . . a 3 . . . . . . 
            . . . . a 3 2 2 3 a . . . . . . 
            . . 7 7 . a 3 3 a . . . . . . . 
            . . 7 7 7 . c c . 7 7 . . . . . 
            . . . 8 7 7 7 . 7 7 7 . . . . . 
            . . . 8 8 7 7 7 7 8 . . . . . . 
            . . . . . 8 7 7 8 . . . . . . . 
            . . . . . . 7 8 . . . . . . . . 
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
let bee: Sprite = null
let Candycane: Sprite = null
let ammo = 0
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
let strikes = 0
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
