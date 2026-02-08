controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    if (duck.vy == 0) {
        duck.vy = -120
    }
})
let duck: Sprite = null
let enemySpeed = 50
let gravity = 500
scene.setBackgroundColor(8)
tiles.setCurrentTilemap(tilemap`level1`)
duck = sprites.create(assets.image`duck`, SpriteKind.Player)
duck.ay = 400
scene.cameraFollowSprite(duck)
controller.moveSprite(duck, 60, 0)
let mr_crabs = sprites.create(img`
    ....................
    ....................
    ....................
    ....................
    ....................
    ........f...f.......
    .2.2.22222222222....
    .222.22222222222.2.2
    22222222222222222222
    .2222222222222222222
    .2222222dddddd222222
    .....22222222222....
    ......222222222.....
    ......222222222.....
    .......2......2.....
    ......22......22....
    .....22........22...
    ....22..........22..
    ....................
    ....................
    `, SpriteKind.Enemy)
mr_crabs.ay = gravity
let american_eagle = sprites.create(img`
    ....................
    ....................
    ....................
    .....dddddd.........
    ....d111111d........
    555ddd11111dd.......
    555df1111111d.......
    5..d11111111d.......
    ...d11111111e.......
    ...e41111114ee......
    ...e4444e4444e......
    ...e4444e4444e......
    ...e44444e444e......
    ....eeeeeeeeee4.....
    .....4....4.e4e.....
    ....44....44........
    ....................
    ....................
    ....................
    ....................
    `, SpriteKind.Enemy)
american_eagle.ay = 400
characterAnimations.loopFrames(
duck,
[img`
    . . . . 1 1 1 . . . . . . . . . 
    . . . 1 1 1 1 1 . . . . . . . . 
    . . . 1 f 1 1 1 . . . . . . . . 
    . 4 4 1 1 1 1 1 . . . . . . . . 
    4 4 4 1 1 1 1 1 . . . . . . . . 
    . . . 1 1 1 1 1 . . . . . . . . 
    . . . 1 1 1 1 1 1 1 1 1 1 . . . 
    . . 1 1 1 1 1 d d d d d 1 1 1 . 
    . . 1 1 1 1 1 1 1 1 1 1 d 1 1 . 
    . . 1 1 1 d 1 1 1 1 1 1 1 d 1 1 
    . . . 1 1 1 d d d d d d d 1 1 . 
    . . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . . . 1 1 1 1 1 1 1 1 1 . . . 
    . . . . . . 4 . . . . 4 . . . . 
    . . . . . . 4 . . . . 4 . . . . 
    . . . . . 5 4 . . . 5 4 . . . . 
    `],
500,
characterAnimations.rule(Predicate.FacingLeft)
)
characterAnimations.loopFrames(
duck,
[img`
    . . . . . . . . . 1 1 1 . . . . 
    . . . . . . . . 1 1 1 1 1 . . . 
    . . . . . . . . 1 1 1 f 1 . . . 
    . . . . . . . . 1 1 1 1 1 4 4 . 
    . . . . . . . . 1 1 1 1 1 4 4 4 
    . . . . . . . . 1 1 1 1 1 . . . 
    . . . 1 1 1 1 1 1 1 1 1 1 . . . 
    . 1 1 1 d d d d d 1 1 1 1 1 . . 
    . 1 1 d 1 1 1 1 1 1 1 1 1 1 . . 
    1 1 d 1 1 1 1 1 1 1 d 1 1 1 . . 
    . 1 1 d d d d d d d 1 1 1 . . . 
    . . 1 1 1 1 1 1 1 1 1 1 1 . . . 
    . . . 1 1 1 1 1 1 1 1 1 . . . . 
    . . . . 4 . . . . 4 . . . . . . 
    . . . . 4 . . . . 4 . . . . . . 
    . . . . 4 5 . . . 4 5 . . . . . 
    `],
500,
characterAnimations.rule(Predicate.FacingRight)
)
mr_crabs.vx = 50
game.onUpdate(function () {
    if (Math.abs(duck.x - american_eagle.x) > 2) {
        if (duck.x < american_eagle.x) {
            american_eagle.vx = enemySpeed * -1
        } else if (duck.x > american_eagle.x) {
            american_eagle.vx = enemySpeed
        }
    } else {
        american_eagle.vx = 0
    }
})
forever(function () {
    if (american_eagle.isHittingTile(CollisionDirection.Left) || american_eagle.isHittingTile(CollisionDirection.Right)) {
        american_eagle.vy = -100
    }
})
forever(function () {
    if (mr_crabs.isHittingTile(CollisionDirection.Left)) {
        mr_crabs.vx = 50
    }
})
forever(function () {
    if (mr_crabs.isHittingTile(CollisionDirection.Right)) {
        mr_crabs.vx = -50
    }
})
