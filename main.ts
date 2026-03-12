scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile6`, function (sprite, location) {
    info.changeScoreBy(1)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile31`, function (sprite, location) {
    info.changeLifeBy(-1)
    music.play(music.createSong(hex`0078000408020107001c00020a006400f401640000040000000000000000000000000000000003240004000800012c0c00100001291400180001251c002000012224002800011e2c0030000119`), music.PlaybackMode.InBackground)
    mySprite.setPosition(130, 62)
})
let mySprite: Sprite = null
tiles.setCurrentTilemap(tilemap`level1`)
mySprite = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . e e e e e e . . . . . . 
    . . . . e f 4 4 f e . . . . . . 
    . . . . e f 4 4 f e . . . . . . 
    . . . . e 4 4 4 4 e . . . . . . 
    . . . . e 4 3 3 4 e . . . . . . 
    . . . . . . 4 4 . . . . . . . . 
    . . . . 2 2 2 2 2 2 . . . . . . 
    . . . . 2 . 2 2 . 2 . . . . . . 
    . . . . 4 . 2 2 . 4 . . . . . . 
    . . . . . . 2 2 . . . . . . . . 
    . . . . 2 2 2 2 2 2 . . . . . . 
    . . . . 2 2 2 2 2 2 . . . . . . 
    . . . . 2 2 2 2 2 2 . . . . . . 
    . . . . 2 2 2 2 2 2 . . . . . . 
    `, SpriteKind.Player)
controller.moveSprite(mySprite, 100, 100)
scene.cameraFollowSprite(mySprite)
info.setLife(3)
info.setScore(0)
