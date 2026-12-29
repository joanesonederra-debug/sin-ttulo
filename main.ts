let valor_ir = 0
let ultimo_tiempo = 0

irRemote.connectInfrared(DigitalPin.P9)

basic.forever(function () {
    valor_ir = irRemote.returnIrButton()

    if (valor_ir != 0) {
        ultimo_tiempo = input.runningTime()

        if (valor_ir == 70) {
            mecanumRobotV2.Motor(LR.Upper_left, MD.Forward, 60)
            mecanumRobotV2.Motor(LR.Lower_left, MD.Forward, 60)
            mecanumRobotV2.Motor(LR.Upper_right, MD.Forward, 60)
            mecanumRobotV2.Motor(LR.Lower_right, MD.Forward, 60)
        } else if (valor_ir == 21) {
            mecanumRobotV2.Motor(LR.Upper_left, MD.Back, 60)
            mecanumRobotV2.Motor(LR.Lower_left, MD.Back, 60)
            mecanumRobotV2.Motor(LR.Upper_right, MD.Back, 60)
            mecanumRobotV2.Motor(LR.Lower_right, MD.Back, 60)
        } else if (valor_ir == 68) {
            mecanumRobotV2.Motor(LR.Upper_left, MD.Back, 60)
            mecanumRobotV2.Motor(LR.Lower_left, MD.Back, 60)
            mecanumRobotV2.Motor(LR.Upper_right, MD.Forward, 60)
            mecanumRobotV2.Motor(LR.Lower_right, MD.Forward, 60)
        } else if (valor_ir == 67) {
            mecanumRobotV2.Motor(LR.Upper_left, MD.Forward, 60)
            mecanumRobotV2.Motor(LR.Lower_left, MD.Forward, 60)
            mecanumRobotV2.Motor(LR.Upper_right, MD.Back, 60)
            mecanumRobotV2.Motor(LR.Lower_right, MD.Back, 60)
        } else if (valor_ir == 64) {
            mecanumRobotV2.state()
        }
    } else if (input.runningTime() - ultimo_tiempo > 400) {
        mecanumRobotV2.state()
    }
})
