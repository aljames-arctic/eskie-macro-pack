import { MODULE_NAME } from './settings.js';

export const database = {};

export async function createDatabase(moduleFolder) {

    const path = `${moduleFolder}/${MODULE_NAME}/assets`;

    database._templates = { 
    // Grid size, start point, end point
    default: [100, 0, 0],
    ranged: [200, 200, 200],
    ranged_01: [200, 0, 200],
    ranged_02: [200, 100, 200],
    line: [200, 200, 200],
    cone: [200, 0, 100],
    ray_01: [200, 0, 100],
    ray_02: [200, 0, 200],
    rope_attack: [200, 1000, 200],
    };
    //--------------------
    //AIR
    //--------------------
    database.air = {
        '01': {
            blue: `${path}/Air/01/Air_01_Blue.webm`,
            green: `${path}/Air/01/Air_01_Green.webm`,
            tan: `${path}/Air/01/Air_01_Tan.webm`,
            white: `${path}/Air/01/Air_01_White.webm`,
            whiteblue: `${path}/Air/01/Air_01_WhiteBlue.webm`,
        },
        circle: {
            '01': {
                one_shot: {
                    blue: {
                        'radius_10ft': `${path}/Air/Circle/01/OneShot/Air_Circle_01_OneShot_Blue_10ft.webm`,
                        'radius_20ft': `${path}/Air/Circle/01/OneShot/Air_Circle_01_OneShot_Blue_20ft.webm`,
                        'radius_30ft': `${path}/Air/Circle/01/OneShot/Air_Circle_01_OneShot_Blue_30ft.webm`
                    },
                    green: {
                        'radius_10ft': `${path}/Air/Circle/01/OneShot/Air_Circle_01_OneShot_Green_10ft.webm`,
                        'radius_20ft': `${path}/Air/Circle/01/OneShot/Air_Circle_01_OneShot_Green_20ft.webm`,
                        'radius_30ft': `${path}/Air/Circle/01/OneShot/Air_Circle_01_OneShot_Green_30ft.webm`
                    },
                    tan: {
                        'radius_10ft': `${path}/Air/Circle/01/OneShot/Air_Circle_01_OneShot_Tan_10ft.webm`,
                        'radius_20ft': `${path}/Air/Circle/01/OneShot/Air_Circle_01_OneShot_Tan_20ft.webm`,
                        'radius_30ft': `${path}/Air/Circle/01/OneShot/Air_Circle_01_OneShot_Tan_30ft.webm`
                    },
                    white: {
                        'radius_10ft': `${path}/Air/Circle/01/OneShot/Air_Circle_01_OneShot_White_10ft.webm`,
                        'radius_20ft': `${path}/Air/Circle/01/OneShot/Air_Circle_01_OneShot_White_20ft.webm`,
                        'radius_30ft': `${path}/Air/Circle/01/OneShot/Air_Circle_01_OneShot_White_30ft.webm`
                    },
                    whiteblue: {
                        'radius_10ft': `${path}/Air/Circle/01/OneShot/Air_Circle_01_OneShot_WhiteBlue_10ft.webm`,
                        'radius_20ft': `${path}/Air/Circle/01/OneShot/Air_Circle_01_OneShot_WhiteBlue_20ft.webm`,
                        'radius_30ft': `${path}/Air/Circle/01/OneShot/Air_Circle_01_OneShot_WhiteBlue_30ft.webm`
                    },
                },
                loop: {
                    _markers: {
                        loop: { start: 500, end: 1500 }
                    },                     
                    blue: {
                        'radius_10ft': `${path}/Air/Circle/01/Loop/Air_Circle_01_Loop_Blue_10ft.webm`,
                        'radius_20ft': `${path}/Air/Circle/01/Loop/Air_Circle_01_Loop_Blue_20ft.webm`,
                        'radius_30ft': `${path}/Air/Circle/01/Loop/Air_Circle_01_Loop_Blue_30ft.webm`
                    },
                    green: {
                        'radius_10ft': `${path}/Air/Circle/01/Loop/Air_Circle_01_Loop_Green_10ft.webm`,
                        'radius_20ft': `${path}/Air/Circle/01/Loop/Air_Circle_01_Loop_Green_20ft.webm`,
                        'radius_30ft': `${path}/Air/Circle/01/Loop/Air_Circle_01_Loop_Green_30ft.webm`
                    },
                    tan: {
                        'radius_10ft': `${path}/Air/Circle/01/Loop/Air_Circle_01_Loop_Tan_10ft.webm`,
                        'radius_20ft': `${path}/Air/Circle/01/Loop/Air_Circle_01_Loop_Tan_20ft.webm`,
                        'radius_30ft': `${path}/Air/Circle/01/Loop/Air_Circle_01_Loop_Tan_30ft.webm`
                    },
                    white: {
                        'radius_10ft': `${path}/Air/Circle/01/Loop/Air_Circle_01_Loop_White_10ft.webm`,
                        'radius_20ft': `${path}/Air/Circle/01/Loop/Air_Circle_01_Loop_White_20ft.webm`,
                        'radius_30ft': `${path}/Air/Circle/01/Loop/Air_Circle_01_Loop_White_30ft.webm`
                    },
                    whiteblue: {
                        'radius_10ft': `${path}/Air/Circle/01/Loop/Air_Circle_01_Loop_WhiteBlue_10ft.webm`,
                        'radius_20ft': `${path}/Air/Circle/01/Loop/Air_Circle_01_Loop_WhiteBlue_20ft.webm`,
                        'radius_30ft': `${path}/Air/Circle/01/Loop/Air_Circle_01_Loop_WhiteBlue_30ft.webm`
                    },
                },
            },
        },
        ranged: {
            '01': {
                _template: 'ranged',
                blue: {
                    '05ft': `${path}/Air/Ranged/01/Air_Ranged_01_Blue_05ft.webm`,
                    '15ft': `${path}/Air/Ranged/01/Air_Ranged_01_Blue_15ft.webm`,
                    '30ft': `${path}/Air/Ranged/01/Air_Ranged_01_Blue_30ft.webm`,
                    '60ft': `${path}/Air/Ranged/01/Air_Ranged_01_Blue_60ft.webm`,
                    '90ft': `${path}/Air/Ranged/01/Air_Ranged_01_Blue_90ft.webm`,
                },
                green: {
                    '05ft': `${path}/Air/Ranged/01/Air_Ranged_01_Green_05ft.webm`,
                    '15ft': `${path}/Air/Ranged/01/Air_Ranged_01_Green_15ft.webm`,
                    '30ft': `${path}/Air/Ranged/01/Air_Ranged_01_Green_30ft.webm`,
                    '60ft': `${path}/Air/Ranged/01/Air_Ranged_01_Green_60ft.webm`,
                    '90ft': `${path}/Air/Ranged/01/Air_Ranged_01_Green_90ft.webm`,
                },
                tan: {
                    '05ft': `${path}/Air/Ranged/01/Air_Ranged_01_Tan_05ft.webm`,
                    '15ft': `${path}/Air/Ranged/01/Air_Ranged_01_Tan_15ft.webm`,
                    '30ft': `${path}/Air/Ranged/01/Air_Ranged_01_Tan_30ft.webm`,
                    '60ft': `${path}/Air/Ranged/01/Air_Ranged_01_Tan_60ft.webm`,
                    '90ft': `${path}/Air/Ranged/01/Air_Ranged_01_Tan_90ft.webm`,
                },
                white: {
                    '05ft': `${path}/Air/Ranged/01/Air_Ranged_01_White_05ft.webm`,
                    '15ft': `${path}/Air/Ranged/01/Air_Ranged_01_White_15ft.webm`,
                    '30ft': `${path}/Air/Ranged/01/Air_Ranged_01_White_30ft.webm`,
                    '60ft': `${path}/Air/Ranged/01/Air_Ranged_01_White_60ft.webm`,
                    '90ft': `${path}/Air/Ranged/01/Air_Ranged_01_White_90ft.webm`,
                },
                whiteblue: {
                    '05ft': `${path}/Air/Ranged/01/Air_Ranged_01_WhiteBlue_05ft.webm`,
                    '15ft': `${path}/Air/Ranged/01/Air_Ranged_01_WhiteBlue_15ft.webm`,
                    '30ft': `${path}/Air/Ranged/01/Air_Ranged_01_WhiteBlue_30ft.webm`,
                    '60ft': `${path}/Air/Ranged/01/Air_Ranged_01_WhiteBlue_60ft.webm`,
                    '90ft': `${path}/Air/Ranged/01/Air_Ranged_01_WhiteBlue_90ft.webm`,
                },
            },
        },
        ray: {
            '01': {
                _template: 'ray_02',
                one_shot: {
                    blue: {
                        '05ft': `${path}/Air/Ray/01/OneShot/Air_Ray_01_OneShot_Blue_05ft.webm`,
                        '15ft': `${path}/Air/Ray/01/OneShot/Air_Ray_01_OneShot_Blue_15ft.webm`,
                        '30ft': `${path}/Air/Ray/01/OneShot/Air_Ray_01_OneShot_Blue_30ft.webm`,
                        '60ft': `${path}/Air/Ray/01/OneShot/Air_Ray_01_OneShot_Blue_60ft.webm`,
                        '90ft': `${path}/Air/Ray/01/OneShot/Air_Ray_01_OneShot_Blue_90ft.webm`,
                    },
                    green: {
                        '05ft': `${path}/Air/Ray/01/OneShot/Air_Ray_01_OneShot_Green_05ft.webm`,
                        '15ft': `${path}/Air/Ray/01/OneShot/Air_Ray_01_OneShot_Green_15ft.webm`,
                        '30ft': `${path}/Air/Ray/01/OneShot/Air_Ray_01_OneShot_Green_30ft.webm`,
                        '60ft': `${path}/Air/Ray/01/OneShot/Air_Ray_01_OneShot_Green_60ft.webm`,
                        '90ft': `${path}/Air/Ray/01/OneShot/Air_Ray_01_OneShot_Green_90ft.webm`,
                    },
                    tan: {
                        '05ft': `${path}/Air/Ray/01/OneShot/Air_Ray_01_OneShot_Tan_05ft.webm`,
                        '15ft': `${path}/Air/Ray/01/OneShot/Air_Ray_01_OneShot_Tan_15ft.webm`,
                        '30ft': `${path}/Air/Ray/01/OneShot/Air_Ray_01_OneShot_Tan_30ft.webm`,
                        '60ft': `${path}/Air/Ray/01/OneShot/Air_Ray_01_OneShot_Tan_60ft.webm`,
                        '90ft': `${path}/Air/Ray/01/OneShot/Air_Ray_01_OneShot_Tan_90ft.webm`,
                    },
                    white: {
                        '05ft': `${path}/Air/Ray/01/OneShot/Air_Ray_01_OneShot_White_05ft.webm`,
                        '15ft': `${path}/Air/Ray/01/OneShot/Air_Ray_01_OneShot_White_15ft.webm`,
                        '30ft': `${path}/Air/Ray/01/OneShot/Air_Ray_01_OneShot_White_30ft.webm`,
                        '60ft': `${path}/Air/Ray/01/OneShot/Air_Ray_01_OneShot_White_60ft.webm`,
                        '90ft': `${path}/Air/Ray/01/OneShot/Air_Ray_01_OneShot_White_90ft.webm`,
                    },
                    whiteblue: {
                        '05ft': `${path}/Air/Ray/01/OneShot/Air_Ray_01_OneShot_WhiteBlue_05ft.webm`,
                        '15ft': `${path}/Air/Ray/01/OneShot/Air_Ray_01_OneShot_WhiteBlue_15ft.webm`,
                        '30ft': `${path}/Air/Ray/01/OneShot/Air_Ray_01_OneShot_WhiteBlue_30ft.webm`,
                        '60ft': `${path}/Air/Ray/01/OneShot/Air_Ray_01_OneShot_WhiteBlue_60ft.webm`,
                        '90ft': `${path}/Air/Ray/01/OneShot/Air_Ray_01_OneShot_WhiteBlue_90ft.webm`,
                    },
                },
                loop: {
                    _markers: {
                        loop: { start: 500, end: 1500 }
                    },                     
                    blue: {
                        '05ft': `${path}/Air/Ray/01/Loop/Air_Ray_01_Loop_Blue_05ft.webm`,
                        '15ft': `${path}/Air/Ray/01/Loop/Air_Ray_01_Loop_Blue_15ft.webm`,
                        '30ft': `${path}/Air/Ray/01/Loop/Air_Ray_01_Loop_Blue_30ft.webm`,
                        '60ft': `${path}/Air/Ray/01/Loop/Air_Ray_01_Loop_Blue_60ft.webm`,
                        '90ft': `${path}/Air/Ray/01/Loop/Air_Ray_01_Loop_Blue_90ft.webm`,
                    },
                    green: {
                        '05ft': `${path}/Air/Ray/01/Loop/Air_Ray_01_Loop_Green_05ft.webm`,
                        '15ft': `${path}/Air/Ray/01/Loop/Air_Ray_01_Loop_Green_15ft.webm`,
                        '30ft': `${path}/Air/Ray/01/Loop/Air_Ray_01_Loop_Green_30ft.webm`,
                        '60ft': `${path}/Air/Ray/01/Loop/Air_Ray_01_Loop_Green_60ft.webm`,
                        '90ft': `${path}/Air/Ray/01/Loop/Air_Ray_01_Loop_Green_90ft.webm`,
                    },
                    tan: {
                        '05ft': `${path}/Air/Ray/01/Loop/Air_Ray_01_Loop_Tan_05ft.webm`,
                        '15ft': `${path}/Air/Ray/01/Loop/Air_Ray_01_Loop_Tan_15ft.webm`,
                        '30ft': `${path}/Air/Ray/01/Loop/Air_Ray_01_Loop_Tan_30ft.webm`,
                        '60ft': `${path}/Air/Ray/01/Loop/Air_Ray_01_Loop_Tan_60ft.webm`,
                        '90ft': `${path}/Air/Ray/01/Loop/Air_Ray_01_Loop_Tan_90ft.webm`,
                    },
                    white: {
                        '05ft': `${path}/Air/Ray/01/Loop/Air_Ray_01_Loop_White_05ft.webm`,
                        '15ft': `${path}/Air/Ray/01/Loop/Air_Ray_01_Loop_White_15ft.webm`,
                        '30ft': `${path}/Air/Ray/01/Loop/Air_Ray_01_Loop_White_30ft.webm`,
                        '60ft': `${path}/Air/Ray/01/Loop/Air_Ray_01_Loop_White_60ft.webm`,
                        '90ft': `${path}/Air/Ray/01/Loop/Air_Ray_01_Loop_White_90ft.webm`,
                    },
                    whiteblue: {
                        '05ft': `${path}/Air/Ray/01/Loop/Air_Ray_01_Loop_WhiteBlue_05ft.webm`,
                        '15ft': `${path}/Air/Ray/01/Loop/Air_Ray_01_Loop_WhiteBlue_15ft.webm`,
                        '30ft': `${path}/Air/Ray/01/Loop/Air_Ray_01_Loop_WhiteBlue_30ft.webm`,
                        '60ft': `${path}/Air/Ray/01/Loop/Air_Ray_01_Loop_WhiteBlue_60ft.webm`,
                        '90ft': `${path}/Air/Ray/01/Loop/Air_Ray_01_Loop_WhiteBlue_90ft.webm`,
                    },
                },
            },
            '02': {
                _template: 'ray_02',
                one_shot: {
                    blue: {
                        '05ft': `${path}/Air/Ray/02/OneShot/Air_Ray_02_OneShot_Blue_05ft.webm`,
                        '15ft': `${path}/Air/Ray/02/OneShot/Air_Ray_02_OneShot_Blue_15ft.webm`,
                        '30ft': `${path}/Air/Ray/02/OneShot/Air_Ray_02_OneShot_Blue_30ft.webm`,
                        '60ft': `${path}/Air/Ray/02/OneShot/Air_Ray_02_OneShot_Blue_60ft.webm`,
                        '90ft': `${path}/Air/Ray/02/OneShot/Air_Ray_02_OneShot_Blue_90ft.webm`,
                    },
                    green: {
                        '05ft': `${path}/Air/Ray/02/OneShot/Air_Ray_02_OneShot_Green_05ft.webm`,
                        '15ft': `${path}/Air/Ray/02/OneShot/Air_Ray_02_OneShot_Green_15ft.webm`,
                        '30ft': `${path}/Air/Ray/02/OneShot/Air_Ray_02_OneShot_Green_30ft.webm`,
                        '60ft': `${path}/Air/Ray/02/OneShot/Air_Ray_02_OneShot_Green_60ft.webm`,
                        '90ft': `${path}/Air/Ray/02/OneShot/Air_Ray_02_OneShot_Green_90ft.webm`,
                    },
                    tan: {
                        '05ft': `${path}/Air/Ray/02/OneShot/Air_Ray_02_OneShot_Tan_05ft.webm`,
                        '15ft': `${path}/Air/Ray/02/OneShot/Air_Ray_02_OneShot_Tan_15ft.webm`,
                        '30ft': `${path}/Air/Ray/02/OneShot/Air_Ray_02_OneShot_Tan_30ft.webm`,
                        '60ft': `${path}/Air/Ray/02/OneShot/Air_Ray_02_OneShot_Tan_60ft.webm`,
                        '90ft': `${path}/Air/Ray/02/OneShot/Air_Ray_02_OneShot_Tan_90ft.webm`,
                    },
                    white: {
                        '05ft': `${path}/Air/Ray/02/OneShot/Air_Ray_02_OneShot_White_05ft.webm`,
                        '15ft': `${path}/Air/Ray/02/OneShot/Air_Ray_02_OneShot_White_15ft.webm`,
                        '30ft': `${path}/Air/Ray/02/OneShot/Air_Ray_02_OneShot_White_30ft.webm`,
                        '60ft': `${path}/Air/Ray/02/OneShot/Air_Ray_02_OneShot_White_60ft.webm`,
                        '90ft': `${path}/Air/Ray/02/OneShot/Air_Ray_02_OneShot_White_90ft.webm`,
                    },
                    whiteblue: {
                        '05ft': `${path}/Air/Ray/02/OneShot/Air_Ray_02_OneShot_WhiteBlue_05ft.webm`,
                        '15ft': `${path}/Air/Ray/02/OneShot/Air_Ray_02_OneShot_WhiteBlue_15ft.webm`,
                        '30ft': `${path}/Air/Ray/02/OneShot/Air_Ray_02_OneShot_WhiteBlue_30ft.webm`,
                        '60ft': `${path}/Air/Ray/02/OneShot/Air_Ray_02_OneShot_WhiteBlue_60ft.webm`,
                        '90ft': `${path}/Air/Ray/02/OneShot/Air_Ray_02_OneShot_WhiteBlue_90ft.webm`,
                    },
                },
                loop: {
                    _markers: {
                        loop: { start: 500, end: 1500 }
                    },
                    blue: {
                        '05ft': `${path}/Air/Ray/02/Loop/Air_Ray_02_Loop_Blue_05ft.webm`,
                        '15ft': `${path}/Air/Ray/02/Loop/Air_Ray_02_Loop_Blue_15ft.webm`,
                        '30ft': `${path}/Air/Ray/02/Loop/Air_Ray_02_Loop_Blue_30ft.webm`,
                        '60ft': `${path}/Air/Ray/02/Loop/Air_Ray_02_Loop_Blue_60ft.webm`,
                        '90ft': `${path}/Air/Ray/02/Loop/Air_Ray_02_Loop_Blue_90ft.webm`,
                    },
                    green: {
                        '05ft': `${path}/Air/Ray/02/Loop/Air_Ray_02_Loop_Green_05ft.webm`,
                        '15ft': `${path}/Air/Ray/02/Loop/Air_Ray_02_Loop_Green_15ft.webm`,
                        '30ft': `${path}/Air/Ray/02/Loop/Air_Ray_02_Loop_Green_30ft.webm`,
                        '60ft': `${path}/Air/Ray/02/Loop/Air_Ray_02_Loop_Green_60ft.webm`,
                        '90ft': `${path}/Air/Ray/02/Loop/Air_Ray_02_Loop_Green_90ft.webm`,
                    },
                    tan: {
                        '05ft': `${path}/Air/Ray/02/Loop/Air_Ray_02_Loop_Tan_05ft.webm`,
                        '15ft': `${path}/Air/Ray/02/Loop/Air_Ray_02_Loop_Tan_15ft.webm`,
                        '30ft': `${path}/Air/Ray/02/Loop/Air_Ray_02_Loop_Tan_30ft.webm`,
                        '60ft': `${path}/Air/Ray/02/Loop/Air_Ray_02_Loop_Tan_60ft.webm`,
                        '90ft': `${path}/Air/Ray/02/Loop/Air_Ray_02_Loop_Tan_90ft.webm`,
                    },
                    white: {
                        '05ft': `${path}/Air/Ray/02/Loop/Air_Ray_02_Loop_White_05ft.webm`,
                        '15ft': `${path}/Air/Ray/02/Loop/Air_Ray_02_Loop_White_15ft.webm`,
                        '30ft': `${path}/Air/Ray/02/Loop/Air_Ray_02_Loop_White_30ft.webm`,
                        '60ft': `${path}/Air/Ray/02/Loop/Air_Ray_02_Loop_White_60ft.webm`,
                        '90ft': `${path}/Air/Ray/02/Loop/Air_Ray_02_Loop_White_90ft.webm`,
                    },
                    whiteblue: {
                        '05ft': `${path}/Air/Ray/02/Loop/Air_Ray_02_Loop_WhiteBlue_05ft.webm`,
                        '15ft': `${path}/Air/Ray/02/Loop/Air_Ray_02_Loop_WhiteBlue_15ft.webm`,
                        '30ft': `${path}/Air/Ray/02/Loop/Air_Ray_02_Loop_WhiteBlue_30ft.webm`,
                        '60ft': `${path}/Air/Ray/02/Loop/Air_Ray_02_Loop_WhiteBlue_60ft.webm`,
                        '90ft': `${path}/Air/Ray/02/Loop/Air_Ray_02_Loop_WhiteBlue_90ft.webm`,
                    },
                },
            },
        },
    };    
    //--------------------
    //ATTACK
    //--------------------
    database.attack = {
        melee: {
            generic: {
                '01': {
                    bludgeoning: {
                        heavy: {
                            blue: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Blue_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Blue_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Blue_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Blue_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Blue_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Blue_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Blue_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Blue_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Blue_Slow_03.webm`,
                                },
                            },
                            green: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Green_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Green_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Green_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Green_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Green_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Green_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Green_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Green_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Green_Slow_03.webm`,
                                },
                            },
                            orange: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Orange_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Orange_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Orange_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Orange_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Orange_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Orange_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Orange_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Orange_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Orange_Slow_03.webm`,
                                },
                            },
                            purple: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Purple_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Purple_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Purple_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Purple_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Purple_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Purple_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Purple_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Purple_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Purple_Slow_03.webm`,
                                },
                            },
                            red: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Red_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Red_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Red_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Red_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Red_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Red_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Red_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Red_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Red_Slow_03.webm`,
                                },
                            },
                            yellow: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Yellow_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Yellow_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Yellow_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Yellow_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Yellow_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Yellow_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Yellow_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Yellow_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_Yellow_Slow_03.webm`,
                                },
                            },
                            white: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_White_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_White_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_White_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_White_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_White_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_White_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_White_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_White_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_White_Slow_03.webm`,
                                },
                            },
                            purpleblack: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_PurpleBlack_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_PurpleBlack_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_PurpleBlack_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_PurpleBlack_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_PurpleBlack_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_PurpleBlack_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_PurpleBlack_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_PurpleBlack_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_PurpleBlack_Slow_03.webm`,
                                },
                            },
                            redblack: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_RedBlack_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_RedBlack_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_RedBlack_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_RedBlack_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_RedBlack_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_RedBlack_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_RedBlack_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_RedBlack_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Heavy/Attack_Melee_Generic_01_Bludgeoning_Heavy_RedBlack_Slow_03.webm`,
                                },
                            },
                        },
                        light: {
                            blue: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Blue_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Blue_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Blue_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Blue_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Blue_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Blue_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Blue_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Blue_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Blue_Slow_03.webm`,
                                },
                            },
                            green: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Green_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Green_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Green_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Green_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Green_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Green_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Green_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Green_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Green_Slow_03.webm`,
                                },
                            },
                            orange: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Orange_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Orange_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Orange_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Orange_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Orange_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Orange_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Orange_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Orange_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Orange_Slow_03.webm`,
                                },
                            },
                            purple: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Purple_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Purple_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Purple_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Purple_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Purple_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Purple_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Purple_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Purple_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Purple_Slow_03.webm`,
                                },
                            },
                            red: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Red_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Red_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Red_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Red_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Red_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Red_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Red_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Red_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Red_Slow_03.webm`,
                                },
                            },
                            yellow: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Yellow_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Yellow_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Yellow_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Yellow_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Yellow_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Yellow_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Yellow_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Yellow_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_Yellow_Slow_03.webm`,
                                },
                            },
                            white: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_White_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_White_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_White_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_White_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_White_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_White_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_White_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_White_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_White_Slow_03.webm`,
                                },
                            },                            
                            purpleblack: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_PurpleBlack_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_PurpleBlack_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_PurpleBlack_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_PurpleBlack_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_PurpleBlack_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_PurpleBlack_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_PurpleBlack_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_PurpleBlack_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_PurpleBlack_Slow_03.webm`,
                                },
                            },
                            redblack: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_RedBlack_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_RedBlack_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_RedBlack_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_RedBlack_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_RedBlack_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_RedBlack_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_RedBlack_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_RedBlack_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Light/Attack_Melee_Generic_01_Bludgeoning_Light_RedBlack_Slow_03.webm`,
                                },
                            },
                        },
                        medium: {
                            blue: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Blue_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Blue_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Blue_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Blue_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Blue_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Blue_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Blue_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Blue_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Blue_Slow_03.webm`,
                                },
                            },
                            green: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Green_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Green_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Green_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Green_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Green_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Green_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Green_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Green_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Green_Slow_03.webm`,
                                },
                            },
                            orange: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Orange_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Orange_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Orange_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Orange_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Orange_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Orange_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Orange_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Orange_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Orange_Slow_03.webm`,
                                },
                            },
                            purple: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Purple_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Purple_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Purple_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Purple_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Purple_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Purple_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Purple_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Purple_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Purple_Slow_03.webm`,
                                },
                            },
                            red: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Red_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Red_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Red_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Red_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Red_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Red_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Red_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Red_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Red_Slow_03.webm`,
                                },
                            },
                            yellow: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Yellow_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Yellow_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Yellow_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Yellow_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Yellow_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Yellow_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Yellow_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Yellow_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_Yellow_Slow_03.webm`,
                                },
                            },
                            white: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_White_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_White_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_White_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_White_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_White_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_White_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_White_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_White_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_White_Slow_03.webm`,
                                },
                            },                            
                            purpleblack: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_PurpleBlack_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_PurpleBlack_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_PurpleBlack_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_PurpleBlack_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_PurpleBlack_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_PurpleBlack_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_PurpleBlack_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_PurpleBlack_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_PurpleBlack_Slow_03.webm`,
                                },
                            },
                            redblack: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_RedBlack_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_RedBlack_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_RedBlack_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_RedBlack_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_RedBlack_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_RedBlack_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_RedBlack_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_RedBlack_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Bludgeoning/Medium/Attack_Melee_Generic_01_Bludgeoning_Medium_RedBlack_Slow_03.webm`,
                                },
                            },
                        },
                    },
                    piercing: {
                        heavy: {
                            blue: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Blue_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Blue_Fast_02.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Blue_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Blue_Normal_02.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Blue_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Blue_Slow_02.webm`,
                                },
                            },
                            green: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Green_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Green_Fast_02.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Green_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Green_Normal_02.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Green_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Green_Slow_02.webm`,
                                },
                            },
                            orange: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Orange_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Orange_Fast_02.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Orange_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Orange_Normal_02.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Orange_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Orange_Slow_02.webm`,
                                },
                            },
                            purple: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Purple_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Purple_Fast_02.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Purple_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Purple_Normal_02.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Purple_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Purple_Slow_02.webm`,
                                },
                            },
                            red: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Red_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Red_Fast_02.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Red_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Red_Normal_02.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Red_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Red_Slow_02.webm`,
                                },
                            },
                            yellow: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Yellow_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Yellow_Fast_02.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Yellow_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Yellow_Normal_02.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Yellow_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_Yellow_Slow_02.webm`,
                                },
                            },
                            white: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_White_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_White_Fast_02.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_White_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_White_Normal_02.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_White_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_White_Slow_02.webm`,
                                },
                            },                               
                            purpleblack: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_PurpleBlack_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_PurpleBlack_Fast_02.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_PurpleBlack_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_PurpleBlack_Normal_02.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_PurpleBlack_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_PurpleBlack_Slow_02.webm`,
                                },
                            },
                            redblack: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_RedBlack_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_RedBlack_Fast_02.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_RedBlack_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_RedBlack_Normal_02.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_RedBlack_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Heavy/Attack_Melee_Generic_01_Piercing_Heavy_RedBlack_Slow_02.webm`,
                                },
                            },
                        },
                        light: {
                            blue: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Blue_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Blue_Fast_02.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Blue_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Blue_Normal_02.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Blue_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Blue_Slow_02.webm`,
                                },
                            },
                            green: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Green_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Green_Fast_02.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Green_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Green_Normal_02.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Green_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Green_Slow_02.webm`,
                                },
                            },
                            orange: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Orange_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Orange_Fast_02.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Orange_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Orange_Normal_02.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Orange_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Orange_Slow_02.webm`,
                                },
                            },
                            purple: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Purple_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Purple_Fast_02.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Purple_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Purple_Normal_02.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Purple_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Purple_Slow_02.webm`,
                                },
                            },
                            red: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Red_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Red_Fast_02.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Red_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Red_Normal_02.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Red_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Red_Slow_02.webm`,
                                },
                            },
                            yellow: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Yellow_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Yellow_Fast_02.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Yellow_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Yellow_Normal_02.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Yellow_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_Yellow_Slow_02.webm`,
                                },
                            },
                            white: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_White_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_White_Fast_02.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_White_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_White_Normal_02.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_White_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_White_Slow_02.webm`,
                                },
                            },                              
                            purpleblack: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_PurpleBlack_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_PurpleBlack_Fast_02.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_PurpleBlack_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_PurpleBlack_Normal_02.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_PurpleBlack_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_PurpleBlack_Slow_02.webm`,
                                },
                            },
                            redblack: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_RedBlack_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_RedBlack_Fast_02.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_RedBlack_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_RedBlack_Normal_02.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_RedBlack_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Light/Attack_Melee_Generic_01_Piercing_Light_RedBlack_Slow_02.webm`,
                                },
                            },
                        },
                        medium: {
                            blue: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Blue_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Blue_Fast_02.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Blue_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Blue_Normal_02.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Blue_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Blue_Slow_02.webm`,
                                },
                            },
                            green: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Green_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Green_Fast_02.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Green_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Green_Normal_02.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Green_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Green_Slow_02.webm`,
                                },
                            },
                            orange: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Orange_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Orange_Fast_02.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Orange_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Orange_Normal_02.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Orange_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Orange_Slow_02.webm`,
                                },
                            },
                            purple: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Purple_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Purple_Fast_02.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Purple_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Purple_Normal_02.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Purple_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Purple_Slow_02.webm`,
                                },
                            },
                            red: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Red_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Red_Fast_02.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Red_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Red_Normal_02.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Red_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Red_Slow_02.webm`,
                                },
                            },
                            yellow: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Yellow_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Yellow_Fast_02.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Yellow_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Yellow_Normal_02.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Yellow_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_Yellow_Slow_02.webm`,
                                },
                            },
                            white: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_White_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_White_Fast_02.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_White_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_White_Normal_02.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_White_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_White_Slow_02.webm`,
                                },
                            },                               
                            purpleblack: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_PurpleBlack_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_PurpleBlack_Fast_02.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_PurpleBlack_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_PurpleBlack_Normal_02.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_PurpleBlack_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_PurpleBlack_Slow_02.webm`,
                                },
                            },
                            redblack: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_RedBlack_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_RedBlack_Fast_02.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_RedBlack_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_RedBlack_Normal_02.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_RedBlack_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Piercing/Medium/Attack_Melee_Generic_01_Piercing_Medium_RedBlack_Slow_02.webm`,
                                },
                            },
                        },
                    },
                    slashing: {
                        heavy: {
                            blue: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Blue_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Blue_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Blue_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Blue_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Blue_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Blue_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Blue_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Blue_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Blue_Slow_03.webm`,
                                },
                            },
                            green: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Green_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Green_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Green_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Green_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Green_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Green_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Green_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Green_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Green_Slow_03.webm`,
                                },
                            },
                            orange: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Orange_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Orange_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Orange_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Orange_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Orange_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Orange_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Orange_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Orange_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Orange_Slow_03.webm`,
                                },
                            },
                            purple: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Purple_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Purple_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Purple_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Purple_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Purple_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Purple_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Purple_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Purple_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Purple_Slow_03.webm`,
                                },
                            },
                            red: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Red_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Red_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Red_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Red_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Red_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Red_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Red_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Red_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Red_Slow_03.webm`,
                                },
                            },
                            yellow: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Yellow_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Yellow_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Yellow_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Yellow_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Yellow_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Yellow_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Yellow_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Yellow_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_Yellow_Slow_03.webm`,
                                },
                            },
                            white: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_White_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_White_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_White_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_White_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_White_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_White_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_White_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_White_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_White_Slow_03.webm`,
                                },
                            },                            
                            purpleblack: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_PurpleBlack_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_PurpleBlack_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_PurpleBlack_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_PurpleBlack_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_PurpleBlack_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_PurpleBlack_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_PurpleBlack_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_PurpleBlack_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_PurpleBlack_Slow_03.webm`,
                                },
                            },
                            redblack: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_RedBlack_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_RedBlack_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_RedBlack_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_RedBlack_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_RedBlack_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_RedBlack_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_RedBlack_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_RedBlack_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Heavy/Attack_Melee_Generic_01_Slashing_Heavy_RedBlack_Slow_03.webm`,
                                },
                            },
                        },
                        light: {
                            blue: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Blue_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Blue_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Blue_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Blue_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Blue_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Blue_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Blue_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Blue_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Blue_Slow_03.webm`,
                                },
                            },
                            green: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Green_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Green_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Green_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Green_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Green_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Green_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Green_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Green_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Green_Slow_03.webm`,
                                },
                            },
                            orange: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Orange_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Orange_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Orange_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Orange_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Orange_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Orange_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Orange_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Orange_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Orange_Slow_03.webm`,
                                },
                            },
                            purple: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Purple_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Purple_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Purple_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Purple_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Purple_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Purple_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Purple_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Purple_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Purple_Slow_03.webm`,
                                },
                            },
                            red: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Red_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Red_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Red_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Red_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Red_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Red_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Red_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Red_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Red_Slow_03.webm`,
                                },
                            },
                            yellow: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Yellow_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Yellow_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Yellow_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Yellow_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Yellow_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Yellow_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Yellow_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Yellow_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_Yellow_Slow_03.webm`,
                                },
                            },
                            white: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_White_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_White_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_White_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_White_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_White_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_White_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_White_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_White_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_White_Slow_03.webm`,
                                },
                            },                              
                            purpleblack: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_PurpleBlack_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_PurpleBlack_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_PurpleBlack_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_PurpleBlack_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_PurpleBlack_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_PurpleBlack_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_PurpleBlack_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_PurpleBlack_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_PurpleBlack_Slow_03.webm`,
                                },
                            },
                            redblack: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_RedBlack_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_RedBlack_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_RedBlack_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_RedBlack_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_RedBlack_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_RedBlack_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_RedBlack_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_RedBlack_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Light/Attack_Melee_Generic_01_Slashing_Light_RedBlack_Slow_03.webm`,
                                },
                            },
                        },
                        medium: {
                            blue: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Blue_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Blue_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Blue_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Blue_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Blue_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Blue_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Blue_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Blue_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Blue_Slow_03.webm`,
                                },
                            },
                            green: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Green_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Green_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Green_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Green_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Green_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Green_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Green_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Green_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Green_Slow_03.webm`,
                                },
                            },
                            orange: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Orange_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Orange_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Orange_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Orange_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Orange_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Orange_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Orange_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Orange_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Orange_Slow_03.webm`,
                                },
                            },
                            purple: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Purple_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Purple_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Purple_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Purple_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Purple_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Purple_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Purple_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Purple_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Purple_Slow_03.webm`,
                                },
                            },
                            red: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Red_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Red_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Red_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Red_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Red_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Red_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Red_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Red_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Red_Slow_03.webm`,
                                },
                            },
                            yellow: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Yellow_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Yellow_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Yellow_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Yellow_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Yellow_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Yellow_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Yellow_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Yellow_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_Yellow_Slow_03.webm`,
                                },
                            },
                            white: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_White_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_White_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_White_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_White_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_White_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_White_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_White_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_White_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_White_Slow_03.webm`,
                                },
                            },                              
                            purpleblack: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_PurpleBlack_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_PurpleBlack_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_PurpleBlack_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_PurpleBlack_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_PurpleBlack_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_PurpleBlack_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_PurpleBlack_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_PurpleBlack_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_PurpleBlack_Slow_03.webm`,
                                },
                            },
                            redblack: {
                                fast:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_RedBlack_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_RedBlack_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_RedBlack_Fast_03.webm`,
                                },
                                normal:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_RedBlack_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_RedBlack_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_RedBlack_Normal_03.webm`,
                                },
                                slow:{
                                    '01': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_RedBlack_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_RedBlack_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Generic/Slashing/Medium/Attack_Melee_Generic_01_Slashing_Medium_RedBlack_Slow_03.webm`,
                                },
                            },
                        },
                    },
                },
            },
            twilight: {
                '01': {
                    bludgeoning: {
                        heavy: {
                            blue: {
                                fast: {
                                    '01': `${path}/Attack/Melee/Twilight/Bludgeoning/Heavy/Attack_Melee_Twilight_01_Bludgeoning_Heavy_Blue_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Bludgeoning/Heavy/Attack_Melee_Twilight_01_Bludgeoning_Heavy_Blue_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Twilight/Bludgeoning/Heavy/Attack_Melee_Twilight_01_Bludgeoning_Heavy_Blue_Fast_03.webm`,
                                },
                                normal: {
                                    '01': `${path}/Attack/Melee/Twilight/Bludgeoning/Heavy/Attack_Melee_Twilight_01_Bludgeoning_Heavy_Blue_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Bludgeoning/Heavy/Attack_Melee_Twilight_01_Bludgeoning_Heavy_Blue_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Twilight/Bludgeoning/Heavy/Attack_Melee_Twilight_01_Bludgeoning_Heavy_Blue_Normal_03.webm`,
                                },
                                slow: {
                                    '01': `${path}/Attack/Melee/Twilight/Bludgeoning/Heavy/Attack_Melee_Twilight_01_Bludgeoning_Heavy_Blue_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Bludgeoning/Heavy/Attack_Melee_Twilight_01_Bludgeoning_Heavy_Blue_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Twilight/Bludgeoning/Heavy/Attack_Melee_Twilight_01_Bludgeoning_Heavy_Blue_Slow_03.webm`,
                                },
                            },
                            black: {
                                fast: {
                                    '01': `${path}/Attack/Melee/Twilight/Bludgeoning/Heavy/Attack_Melee_Twilight_01_Bludgeoning_Heavy_Black_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Bludgeoning/Heavy/Attack_Melee_Twilight_01_Bludgeoning_Heavy_Black_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Twilight/Bludgeoning/Heavy/Attack_Melee_Twilight_01_Bludgeoning_Heavy_Black_Fast_03.webm`,
                                },
                                normal: {
                                    '01': `${path}/Attack/Melee/Twilight/Bludgeoning/Heavy/Attack_Melee_Twilight_01_Bludgeoning_Heavy_Black_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Bludgeoning/Heavy/Attack_Melee_Twilight_01_Bludgeoning_Heavy_Black_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Twilight/Bludgeoning/Heavy/Attack_Melee_Twilight_01_Bludgeoning_Heavy_Black_Normal_03.webm`,
                                },
                                slow: {
                                    '01': `${path}/Attack/Melee/Twilight/Bludgeoning/Heavy/Attack_Melee_Twilight_01_Bludgeoning_Heavy_Black_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Bludgeoning/Heavy/Attack_Melee_Twilight_01_Bludgeoning_Heavy_Black_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Twilight/Bludgeoning/Heavy/Attack_Melee_Twilight_01_Bludgeoning_Heavy_Black_Slow_03.webm`,
                                },
                            },
                        },
                        light: {
                            blue: {
                                fast: {
                                    '01': `${path}/Attack/Melee/Twilight/Bludgeoning/Light/Attack_Melee_Twilight_01_Bludgeoning_Light_Blue_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Bludgeoning/Light/Attack_Melee_Twilight_01_Bludgeoning_Light_Blue_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Twilight/Bludgeoning/Light/Attack_Melee_Twilight_01_Bludgeoning_Light_Blue_Fast_03.webm`,
                                },
                                normal: {
                                    '01': `${path}/Attack/Melee/Twilight/Bludgeoning/Light/Attack_Melee_Twilight_01_Bludgeoning_Light_Blue_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Bludgeoning/Light/Attack_Melee_Twilight_01_Bludgeoning_Light_Blue_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Twilight/Bludgeoning/Light/Attack_Melee_Twilight_01_Bludgeoning_Light_Blue_Normal_03.webm`,
                                },
                                slow: {
                                    '01': `${path}/Attack/Melee/Twilight/Bludgeoning/Light/Attack_Melee_Twilight_01_Bludgeoning_Light_Blue_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Bludgeoning/Light/Attack_Melee_Twilight_01_Bludgeoning_Light_Blue_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Twilight/Bludgeoning/Light/Attack_Melee_Twilight_01_Bludgeoning_Light_Blue_Slow_03.webm`,
                                },
                            },
                            black: {
                                fast: {
                                    '01': `${path}/Attack/Melee/Twilight/Bludgeoning/Light/Attack_Melee_Twilight_01_Bludgeoning_Light_Black_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Bludgeoning/Light/Attack_Melee_Twilight_01_Bludgeoning_Light_Black_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Twilight/Bludgeoning/Light/Attack_Melee_Twilight_01_Bludgeoning_Light_Black_Fast_03.webm`,
                                },
                                normal: {
                                    '01': `${path}/Attack/Melee/Twilight/Bludgeoning/Light/Attack_Melee_Twilight_01_Bludgeoning_Light_Black_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Bludgeoning/Light/Attack_Melee_Twilight_01_Bludgeoning_Light_Black_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Twilight/Bludgeoning/Light/Attack_Melee_Twilight_01_Bludgeoning_Light_Black_Normal_03.webm`,
                                },
                                slow: {
                                    '01': `${path}/Attack/Melee/Twilight/Bludgeoning/Light/Attack_Melee_Twilight_01_Bludgeoning_Light_Black_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Bludgeoning/Light/Attack_Melee_Twilight_01_Bludgeoning_Light_Black_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Twilight/Bludgeoning/Light/Attack_Melee_Twilight_01_Bludgeoning_Light_Black_Slow_03.webm`,
                                },
                            },
                        },
                        medium: {
                            blue: {
                                fast: {
                                    '01': `${path}/Attack/Melee/Twilight/Bludgeoning/Medium/Attack_Melee_Twilight_01_Bludgeoning_Medium_Blue_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Bludgeoning/Medium/Attack_Melee_Twilight_01_Bludgeoning_Medium_Blue_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Twilight/Bludgeoning/Medium/Attack_Melee_Twilight_01_Bludgeoning_Medium_Blue_Fast_03.webm`,
                                },
                                normal: {
                                    '01': `${path}/Attack/Melee/Twilight/Bludgeoning/Medium/Attack_Melee_Twilight_01_Bludgeoning_Medium_Blue_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Bludgeoning/Medium/Attack_Melee_Twilight_01_Bludgeoning_Medium_Blue_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Twilight/Bludgeoning/Medium/Attack_Melee_Twilight_01_Bludgeoning_Medium_Blue_Normal_03.webm`,
                                },
                                slow: {
                                    '01': `${path}/Attack/Melee/Twilight/Bludgeoning/Medium/Attack_Melee_Twilight_01_Bludgeoning_Medium_Blue_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Bludgeoning/Medium/Attack_Melee_Twilight_01_Bludgeoning_Medium_Blue_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Twilight/Bludgeoning/Medium/Attack_Melee_Twilight_01_Bludgeoning_Medium_Blue_Slow_03.webm`,
                                },
                            },
                            black: {
                                fast: {
                                    '01': `${path}/Attack/Melee/Twilight/Bludgeoning/Medium/Attack_Melee_Twilight_01_Bludgeoning_Medium_Black_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Bludgeoning/Medium/Attack_Melee_Twilight_01_Bludgeoning_Medium_Black_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Twilight/Bludgeoning/Medium/Attack_Melee_Twilight_01_Bludgeoning_Medium_Black_Fast_03.webm`,
                                },
                                normal: {
                                    '01': `${path}/Attack/Melee/Twilight/Bludgeoning/Medium/Attack_Melee_Twilight_01_Bludgeoning_Medium_Black_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Bludgeoning/Medium/Attack_Melee_Twilight_01_Bludgeoning_Medium_Black_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Twilight/Bludgeoning/Medium/Attack_Melee_Twilight_01_Bludgeoning_Medium_Black_Normal_03.webm`,
                                },
                                slow: {
                                    '01': `${path}/Attack/Melee/Twilight/Bludgeoning/Medium/Attack_Melee_Twilight_01_Bludgeoning_Medium_Black_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Bludgeoning/Medium/Attack_Melee_Twilight_01_Bludgeoning_Medium_Black_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Twilight/Bludgeoning/Medium/Attack_Melee_Twilight_01_Bludgeoning_Medium_Black_Slow_03.webm`,
                                },
                            },
                        },
                    },
                    piercing: {
                        heavy: {
                            blue: {
                                fast: {
                                    '01': `${path}/Attack/Melee/Twilight/Piercing/Heavy/Attack_Melee_Twilight_01_Piercing_Heavy_Blue_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Piercing/Heavy/Attack_Melee_Twilight_01_Piercing_Heavy_Blue_Fast_02.webm`,
                                },
                                normal: {
                                    '01': `${path}/Attack/Melee/Twilight/Piercing/Heavy/Attack_Melee_Twilight_01_Piercing_Heavy_Blue_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Piercing/Heavy/Attack_Melee_Twilight_01_Piercing_Heavy_Blue_Normal_02.webm`,
                                },
                                slow: {
                                    '01': `${path}/Attack/Melee/Twilight/Piercing/Heavy/Attack_Melee_Twilight_01_Piercing_Heavy_Blue_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Piercing/Heavy/Attack_Melee_Twilight_01_Piercing_Heavy_Blue_Slow_02.webm`,
                                },
                            },
                            black: {
                                fast: {
                                    '01': `${path}/Attack/Melee/Twilight/Piercing/Heavy/Attack_Melee_Twilight_01_Piercing_Heavy_Black_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Piercing/Heavy/Attack_Melee_Twilight_01_Piercing_Heavy_Black_Fast_02.webm`,
                                },
                                normal: {
                                    '01': `${path}/Attack/Melee/Twilight/Piercing/Heavy/Attack_Melee_Twilight_01_Piercing_Heavy_Black_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Piercing/Heavy/Attack_Melee_Twilight_01_Piercing_Heavy_Black_Normal_02.webm`,
                                },
                                slow: {
                                    '01': `${path}/Attack/Melee/Twilight/Piercing/Heavy/Attack_Melee_Twilight_01_Piercing_Heavy_Black_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Piercing/Heavy/Attack_Melee_Twilight_01_Piercing_Heavy_Black_Slow_02.webm`
                                },
                            },
                        },
                        light: {
                            blue: {
                                fast: {
                                    '01': `${path}/Attack/Melee/Twilight/Piercing/Light/Attack_Melee_Twilight_01_Piercing_Light_Blue_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Piercing/Light/Attack_Melee_Twilight_01_Piercing_Light_Blue_Fast_02.webm`,
                                },
                                normal: {
                                    '01': `${path}/Attack/Melee/Twilight/Piercing/Light/Attack_Melee_Twilight_01_Piercing_Light_Blue_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Piercing/Light/Attack_Melee_Twilight_01_Piercing_Light_Blue_Normal_02.webm`,
                                },
                                slow: {
                                    '01': `${path}/Attack/Melee/Twilight/Piercing/Light/Attack_Melee_Twilight_01_Piercing_Light_Blue_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Piercing/Light/Attack_Melee_Twilight_01_Piercing_Light_Blue_Slow_02.webm`,
                                },
                            },
                            black: {
                                fast: {
                                    '01': `${path}/Attack/Melee/Twilight/Piercing/Light/Attack_Melee_Twilight_01_Piercing_Light_Black_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Piercing/Light/Attack_Melee_Twilight_01_Piercing_Light_Black_Fast_02.webm`,
                                },
                                normal: {
                                    '01': `${path}/Attack/Melee/Twilight/Piercing/Light/Attack_Melee_Twilight_01_Piercing_Light_Black_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Piercing/Light/Attack_Melee_Twilight_01_Piercing_Light_Black_Normal_02.webm`,
                                },
                              slow: {
                                    '01': `${path}/Attack/Melee/Twilight/Piercing/Light/Attack_Melee_Twilight_01_Piercing_Light_Black_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Piercing/Light/Attack_Melee_Twilight_01_Piercing_Light_Black_Slow_02.webm`,
                                },
                            },
                        },
                        medium: {
                            blue: {
                                fast: {
                                    '01': `${path}/Attack/Melee/Twilight/Piercing/Medium/Attack_Melee_Twilight_01_Piercing_Medium_Blue_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Piercing/Medium/Attack_Melee_Twilight_01_Piercing_Medium_Blue_Fast_02.webm`,
                                },
                                normal: {
                                    '01': `${path}/Attack/Melee/Twilight/Piercing/Medium/Attack_Melee_Twilight_01_Piercing_Medium_Blue_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Piercing/Medium/Attack_Melee_Twilight_01_Piercing_Medium_Blue_Normal_02.webm`,
                                },
                                slow: {
                                    '01': `${path}/Attack/Melee/Twilight/Piercing/Medium/Attack_Melee_Twilight_01_Piercing_Medium_Blue_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Piercing/Medium/Attack_Melee_Twilight_01_Piercing_Medium_Blue_Slow_02.webm`,
                                },
                            },
                            black: {
                                fast: {
                                    '01': `${path}/Attack/Melee/Twilight/Piercing/Medium/Attack_Melee_Twilight_01_Piercing_Medium_Black_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Piercing/Medium/Attack_Melee_Twilight_01_Piercing_Medium_Black_Fast_02.webm`,
                                },
                                normal: {
                                    '01': `${path}/Attack/Melee/Twilight/Piercing/Medium/Attack_Melee_Twilight_01_Piercing_Medium_Black_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Piercing/Medium/Attack_Melee_Twilight_01_Piercing_Medium_Black_Normal_02.webm`,
                                },
                                slow: {
                                    '01': `${path}/Attack/Melee/Twilight/Piercing/Medium/Attack_Melee_Twilight_01_Piercing_Medium_Black_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Piercing/Medium/Attack_Melee_Twilight_01_Piercing_Medium_Black_Slow_02.webm`,
                                },
                            },
                        },
                    },                    
                    slashing: {
                        heavy: {
                            blue: {
                                fast: {
                                    '01': `${path}/Attack/Melee/Twilight/Slashing/Heavy/Attack_Melee_Twilight_01_Slashing_Heavy_Blue_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Slashing/Heavy/Attack_Melee_Twilight_01_Slashing_Heavy_Blue_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Twilight/Slashing/Heavy/Attack_Melee_Twilight_01_Slashing_Heavy_Blue_Fast_03.webm`,
                                },
                                normal: {
                                    '01': `${path}/Attack/Melee/Twilight/Slashing/Heavy/Attack_Melee_Twilight_01_Slashing_Heavy_Blue_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Slashing/Heavy/Attack_Melee_Twilight_01_Slashing_Heavy_Blue_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Twilight/Slashing/Heavy/Attack_Melee_Twilight_01_Slashing_Heavy_Blue_Normal_03.webm`,
                                },
                                slow: {
                                    '01': `${path}/Attack/Melee/Twilight/Slashing/Heavy/Attack_Melee_Twilight_01_Slashing_Heavy_Blue_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Slashing/Heavy/Attack_Melee_Twilight_01_Slashing_Heavy_Blue_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Twilight/Slashing/Heavy/Attack_Melee_Twilight_01_Slashing_Heavy_Blue_Slow_03.webm`,
                                },
                            },
                            black: {
                                fast: {
                                    '01': `${path}/Attack/Melee/Twilight/Slashing/Heavy/Attack_Melee_Twilight_01_Slashing_Heavy_Black_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Slashing/Heavy/Attack_Melee_Twilight_01_Slashing_Heavy_Black_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Twilight/Slashing/Heavy/Attack_Melee_Twilight_01_Slashing_Heavy_Black_Fast_03.webm`,
                                },
                                normal: {
                                    '01': `${path}/Attack/Melee/Twilight/Slashing/Heavy/Attack_Melee_Twilight_01_Slashing_Heavy_Black_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Slashing/Heavy/Attack_Melee_Twilight_01_Slashing_Heavy_Black_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Twilight/Slashing/Heavy/Attack_Melee_Twilight_01_Slashing_Heavy_Black_Normal_03.webm`,
                                },
                                slow: {
                                    '01': `${path}/Attack/Melee/Twilight/Slashing/Heavy/Attack_Melee_Twilight_01_Slashing_Heavy_Black_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Slashing/Heavy/Attack_Melee_Twilight_01_Slashing_Heavy_Black_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Twilight/Slashing/Heavy/Attack_Melee_Twilight_01_Slashing_Heavy_Black_Slow_03.webm`,
                                },
                            },
                        },
                        light: {
                            blue: {
                                fast: {
                                    '01': `${path}/Attack/Melee/Twilight/Slashing/Light/Attack_Melee_Twilight_01_Slashing_Light_Blue_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Slashing/Light/Attack_Melee_Twilight_01_Slashing_Light_Blue_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Twilight/Slashing/Light/Attack_Melee_Twilight_01_Slashing_Light_Blue_Fast_03.webm`,
                                },
                                normal: {
                                    '01': `${path}/Attack/Melee/Twilight/Slashing/Light/Attack_Melee_Twilight_01_Slashing_Light_Blue_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Slashing/Light/Attack_Melee_Twilight_01_Slashing_Light_Blue_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Twilight/Slashing/Light/Attack_Melee_Twilight_01_Slashing_Light_Blue_Normal_03.webm`,
                                },
                                slow: {
                                    '01': `${path}/Attack/Melee/Twilight/Slashing/Light/Attack_Melee_Twilight_01_Slashing_Light_Blue_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Slashing/Light/Attack_Melee_Twilight_01_Slashing_Light_Blue_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Twilight/Slashing/Light/Attack_Melee_Twilight_01_Slashing_Light_Blue_Slow_03.webm`,
                                },
                            },
                            black: {
                                fast: {
                                    '01': `${path}/Attack/Melee/Twilight/Slashing/Light/Attack_Melee_Twilight_01_Slashing_Light_Black_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Slashing/Light/Attack_Melee_Twilight_01_Slashing_Light_Black_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Twilight/Slashing/Light/Attack_Melee_Twilight_01_Slashing_Light_Black_Fast_03.webm`,
                                },
                                normal: {
                                    '01': `${path}/Attack/Melee/Twilight/Slashing/Light/Attack_Melee_Twilight_01_Slashing_Light_Black_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Slashing/Light/Attack_Melee_Twilight_01_Slashing_Light_Black_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Twilight/Slashing/Light/Attack_Melee_Twilight_01_Slashing_Light_Black_Normal_03.webm`,
                                },
                                slow: {
                                    '01': `${path}/Attack/Melee/Twilight/Slashing/Light/Attack_Melee_Twilight_01_Slashing_Light_Black_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Slashing/Light/Attack_Melee_Twilight_01_Slashing_Light_Black_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Twilight/Slashing/Light/Attack_Melee_Twilight_01_Slashing_Light_Black_Slow_03.webm`,
                                },
                            },
                        },
                        medium: {
                            blue: {
                                fast: {
                                    '01': `${path}/Attack/Melee/Twilight/Slashing/Medium/Attack_Melee_Twilight_01_Slashing_Medium_Blue_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Slashing/Medium/Attack_Melee_Twilight_01_Slashing_Medium_Blue_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Twilight/Slashing/Medium/Attack_Melee_Twilight_01_Slashing_Medium_Blue_Fast_03.webm`,
                                },
                                normal: {
                                    '01': `${path}/Attack/Melee/Twilight/Slashing/Medium/Attack_Melee_Twilight_01_Slashing_Medium_Blue_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Slashing/Medium/Attack_Melee_Twilight_01_Slashing_Medium_Blue_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Twilight/Slashing/Medium/Attack_Melee_Twilight_01_Slashing_Medium_Blue_Normal_03.webm`,
                                },
                                slow: {
                                    '01': `${path}/Attack/Melee/Twilight/Slashing/Medium/Attack_Melee_Twilight_01_Slashing_Medium_Blue_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Slashing/Medium/Attack_Melee_Twilight_01_Slashing_Medium_Blue_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Twilight/Slashing/Medium/Attack_Melee_Twilight_01_Slashing_Medium_Blue_Slow_03.webm`,
                                },
                            },
                            black: {
                                fast: {
                                    '01': `${path}/Attack/Melee/Twilight/Slashing/Medium/Attack_Melee_Twilight_01_Slashing_Medium_Black_Fast_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Slashing/Medium/Attack_Melee_Twilight_01_Slashing_Medium_Black_Fast_02.webm`,
                                    '03': `${path}/Attack/Melee/Twilight/Slashing/Medium/Attack_Melee_Twilight_01_Slashing_Medium_Black_Fast_03.webm`,
                                },
                                normal: {
                                    '01': `${path}/Attack/Melee/Twilight/Slashing/Medium/Attack_Melee_Twilight_01_Slashing_Medium_Black_Normal_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Slashing/Medium/Attack_Melee_Twilight_01_Slashing_Medium_Black_Normal_02.webm`,
                                    '03': `${path}/Attack/Melee/Twilight/Slashing/Medium/Attack_Melee_Twilight_01_Slashing_Medium_Black_Normal_03.webm`,
                                },
                                slow: {
                                    '01': `${path}/Attack/Melee/Twilight/Slashing/Medium/Attack_Melee_Twilight_01_Slashing_Medium_Black_Slow_01.webm`,
                                    '02': `${path}/Attack/Melee/Twilight/Slashing/Medium/Attack_Melee_Twilight_01_Slashing_Medium_Black_Slow_02.webm`,
                                    '03': `${path}/Attack/Melee/Twilight/Slashing/Medium/Attack_Melee_Twilight_01_Slashing_Medium_Black_Slow_03.webm`,
                                },
                            },
                        },
                    },                    
                },
            },
        },
        ranged: {
            arrow: {
                '01': {
                    _template: 'ranged',
                    physical: {
                        heavy: {
                            blue: {
                                fast: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Blue_Fast_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Blue_Fast_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Blue_Fast_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Blue_Fast_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Blue_Fast_90ft.webm`,
                                },
                                normal: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Blue_Normal_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Blue_Normal_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Blue_Normal_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Blue_Normal_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Blue_Normal_90ft.webm`,
                                },
                                slow: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Blue_Slow_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Blue_Slow_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Blue_Slow_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Blue_Slow_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Blue_Slow_90ft.webm`,
                                },
                            },
                            green: {
                                fast: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Green_Fast_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Green_Fast_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Green_Fast_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Green_Fast_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Green_Fast_90ft.webm`,
                                },
                                normal: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Green_Normal_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Green_Normal_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Green_Normal_30ft.webm`,  
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Green_Normal_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Green_Normal_90ft.webm`,
                                },
                                slow: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Green_Slow_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Green_Slow_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Green_Slow_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Green_Slow_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Green_Slow_90ft.webm`,
                                },
                            },
                            orange: {
                                fast: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Orange_Fast_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Orange_Fast_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Orange_Fast_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Orange_Fast_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Orange_Fast_90ft.webm`,
                                },
                                normal: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Orange_Normal_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Orange_Normal_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Orange_Normal_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Orange_Normal_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Orange_Normal_90ft.webm`,
                                },
                                slow: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Orange_Slow_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Orange_Slow_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Orange_Slow_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Orange_Slow_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Orange_Slow_90ft.webm`,
                                },
                            },
                            purple: {
                                fast: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Purple_Fast_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Purple_Fast_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Purple_Fast_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Purple_Fast_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Purple_Fast_90ft.webm`,
                                },
                                normal: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Purple_Normal_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Purple_Normal_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Purple_Normal_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Purple_Normal_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Purple_Normal_90ft.webm`,
                                },
                                slow: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Purple_Slow_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Purple_Slow_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Purple_Slow_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Purple_Slow_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Purple_Slow_90ft.webm`,
                                },
                            },
                            red: {
                                fast: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Red_Fast_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Red_Fast_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Red_Fast_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Red_Fast_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Red_Fast_90ft.webm`,
                                },
                                normal: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Red_Normal_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Red_Normal_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Red_Normal_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Red_Normal_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Red_Normal_90ft.webm`,
                                },
                                slow: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Red_Slow_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Red_Slow_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Red_Slow_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Red_Slow_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Red_Slow_90ft.webm`,
                                },
                            },
                            yellow: {
                                fast: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Yellow_Fast_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Yellow_Fast_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Yellow_Fast_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Yellow_Fast_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Yellow_Fast_90ft.webm`,
                                },
                                normal: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Yellow_Normal_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Yellow_Normal_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Yellow_Normal_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Yellow_Normal_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Yellow_Normal_90ft.webm`,
                                },
                                slow: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Yellow_Slow_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Yellow_Slow_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Yellow_Slow_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Yellow_Slow_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_Yellow_Slow_90ft.webm`,
                                },
                            },
                            white: {
                                fast: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_White_Fast_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_White_Fast_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_White_Fast_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_White_Fast_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_White_Fast_90ft.webm`,
                                },
                                normal: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_White_Normal_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_White_Normal_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_White_Normal_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_White_Normal_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_White_Normal_90ft.webm`,
                                },
                                slow: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_White_Slow_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_White_Slow_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_White_Slow_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_White_Slow_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_White_Slow_90ft.webm`,
                                },
                            },
                            purpleblack: {
                                fast: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_PurpleBlack_Fast_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_PurpleBlack_Fast_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_PurpleBlack_Fast_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_PurpleBlack_Fast_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_PurpleBlack_Fast_90ft.webm`,
                                },
                                normal: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_PurpleBlack_Normal_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_PurpleBlack_Normal_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_PurpleBlack_Normal_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_PurpleBlack_Normal_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_PurpleBlack_Normal_90ft.webm`,
                                },
                                slow: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_PurpleBlack_Slow_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_PurpleBlack_Slow_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_PurpleBlack_Slow_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_PurpleBlack_Slow_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_PurpleBlack_Slow_90ft.webm`,
                                },
                            },
                            redblack: {
                                fast: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_RedBlack_Fast_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_RedBlack_Fast_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_RedBlack_Fast_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_RedBlack_Fast_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_RedBlack_Fast_90ft.webm`,
                                },
                                normal: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_RedBlack_Normal_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_RedBlack_Normal_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_RedBlack_Normal_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_RedBlack_Normal_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_RedBlack_Normal_90ft.webm`,
                                },
                                slow: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_RedBlack_Slow_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_RedBlack_Slow_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_RedBlack_Slow_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_RedBlack_Slow_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Heavy/Attack_Ranged_Arrow_01_Physical_Heavy_RedBlack_Slow_90ft.webm`,
                                },
                            },
                        },
                        light: {
                            blue: {
                                fast: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Blue_Fast_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Blue_Fast_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Blue_Fast_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Blue_Fast_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Blue_Fast_90ft.webm`,
                                },
                                normal: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Blue_Normal_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Blue_Normal_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Blue_Normal_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Blue_Normal_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Blue_Normal_90ft.webm`,
                                },
                                slow: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Blue_Slow_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Blue_Slow_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Blue_Slow_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Blue_Slow_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Blue_Slow_90ft.webm`,
                                },
                            },
                            green: {
                                fast: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Green_Fast_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Green_Fast_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Green_Fast_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Green_Fast_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Green_Fast_90ft.webm`,
                                },
                                normal: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Green_Normal_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Green_Normal_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Green_Normal_30ft.webm`,  
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Green_Normal_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Green_Normal_90ft.webm`,
                                },
                                slow: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Green_Slow_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Green_Slow_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Green_Slow_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Green_Slow_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Green_Slow_90ft.webm`,
                                },
                            },
                            orange: {
                                fast: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Orange_Fast_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Orange_Fast_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Orange_Fast_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Orange_Fast_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Orange_Fast_90ft.webm`,
                                },
                                normal: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Orange_Normal_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Orange_Normal_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Orange_Normal_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Orange_Normal_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Orange_Normal_90ft.webm`,
                                },
                                slow: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Orange_Slow_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Orange_Slow_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Orange_Slow_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Orange_Slow_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Orange_Slow_90ft.webm`,
                                },
                            },
                            purple: {
                                fast: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Purple_Fast_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Purple_Fast_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Purple_Fast_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Purple_Fast_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Purple_Fast_90ft.webm`,
                                },
                                normal: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Purple_Normal_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Purple_Normal_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Purple_Normal_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Purple_Normal_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Purple_Normal_90ft.webm`,
                                },
                                slow: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Purple_Slow_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Purple_Slow_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Purple_Slow_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Purple_Slow_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Purple_Slow_90ft.webm`,
                                },
                            },
                            red: {
                                fast: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Red_Fast_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Red_Fast_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Red_Fast_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Red_Fast_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Red_Fast_90ft.webm`,
                                },
                                normal: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Red_Normal_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Red_Normal_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Red_Normal_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Red_Normal_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Red_Normal_90ft.webm`,
                                },
                                slow: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Red_Slow_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Red_Slow_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Red_Slow_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Red_Slow_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Red_Slow_90ft.webm`,
                                },
                            },
                            yellow: {
                                fast: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Yellow_Fast_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Yellow_Fast_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Yellow_Fast_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Yellow_Fast_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Yellow_Fast_90ft.webm`,
                                },
                                normal: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Yellow_Normal_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Yellow_Normal_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Yellow_Normal_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Yellow_Normal_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Yellow_Normal_90ft.webm`,
                                },
                                slow: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Yellow_Slow_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Yellow_Slow_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Yellow_Slow_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Yellow_Slow_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_Yellow_Slow_90ft.webm`,
                                },
                            },
                            white: {
                                fast: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_White_Fast_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_White_Fast_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_White_Fast_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_White_Fast_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_White_Fast_90ft.webm`,
                                },
                                normal: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_White_Normal_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_White_Normal_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_White_Normal_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_White_Normal_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_White_Normal_90ft.webm`,
                                },
                                slow: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_White_Slow_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_White_Slow_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_White_Slow_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_White_Slow_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_White_Slow_90ft.webm`,
                                },
                            },
                            purpleblack: {
                                fast: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_PurpleBlack_Fast_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_PurpleBlack_Fast_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_PurpleBlack_Fast_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_PurpleBlack_Fast_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_PurpleBlack_Fast_90ft.webm`,
                                },
                                normal: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_PurpleBlack_Normal_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_PurpleBlack_Normal_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_PurpleBlack_Normal_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_PurpleBlack_Normal_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_PurpleBlack_Normal_90ft.webm`,
                                },
                                slow: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_PurpleBlack_Slow_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_PurpleBlack_Slow_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_PurpleBlack_Slow_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_PurpleBlack_Slow_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_PurpleBlack_Slow_90ft.webm`,
                                },
                            },
                            redblack: {
                                fast: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_RedBlack_Fast_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_RedBlack_Fast_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_RedBlack_Fast_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_RedBlack_Fast_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_RedBlack_Fast_90ft.webm`,
                                },
                                normal: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_RedBlack_Normal_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_RedBlack_Normal_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_RedBlack_Normal_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_RedBlack_Normal_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_RedBlack_Normal_90ft.webm`,
                                },
                                slow: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_RedBlack_Slow_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_RedBlack_Slow_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_RedBlack_Slow_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_RedBlack_Slow_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Light/Attack_Ranged_Arrow_01_Physical_Light_RedBlack_Slow_90ft.webm`,
                                },
                            },
                        },
                        medium: {
                            blue: {
                                fast: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Blue_Fast_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Blue_Fast_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Blue_Fast_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Blue_Fast_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Blue_Fast_90ft.webm`,
                                },
                                normal: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Blue_Normal_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Blue_Normal_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Blue_Normal_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Blue_Normal_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Blue_Normal_90ft.webm`,
                                },
                                slow: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Blue_Slow_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Blue_Slow_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Blue_Slow_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Blue_Slow_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Blue_Slow_90ft.webm`,
                                },
                            },
                            green: {
                                fast: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Green_Fast_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Green_Fast_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Green_Fast_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Green_Fast_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Green_Fast_90ft.webm`,
                                },
                                normal: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Green_Normal_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Green_Normal_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Green_Normal_30ft.webm`,  
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Green_Normal_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Green_Normal_90ft.webm`,
                                },
                                slow: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Green_Slow_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Green_Slow_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Green_Slow_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Green_Slow_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Green_Slow_90ft.webm`,
                                },
                            },
                            orange: {
                                fast: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Orange_Fast_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Orange_Fast_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Orange_Fast_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Orange_Fast_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Orange_Fast_90ft.webm`,
                                },
                                normal: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Orange_Normal_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Orange_Normal_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Orange_Normal_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Orange_Normal_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Orange_Normal_90ft.webm`,
                                },
                                slow: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Orange_Slow_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Orange_Slow_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Orange_Slow_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Orange_Slow_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Orange_Slow_90ft.webm`,
                                },
                            },
                            purple: {
                                fast: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Purple_Fast_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Purple_Fast_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Purple_Fast_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Purple_Fast_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Purple_Fast_90ft.webm`,
                                },
                                normal: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Purple_Normal_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Purple_Normal_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Purple_Normal_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Purple_Normal_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Purple_Normal_90ft.webm`,
                                },
                                slow: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Purple_Slow_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Purple_Slow_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Purple_Slow_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Purple_Slow_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Purple_Slow_90ft.webm`,
                                },
                            },
                            red: {
                                fast: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Red_Fast_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Red_Fast_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Red_Fast_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Red_Fast_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Red_Fast_90ft.webm`,
                                },
                                normal: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Red_Normal_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Red_Normal_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Red_Normal_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Red_Normal_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Red_Normal_90ft.webm`,
                                },
                                slow: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Red_Slow_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Red_Slow_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Red_Slow_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Red_Slow_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Red_Slow_90ft.webm`,
                                },
                            },
                            yellow: {
                                fast: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Yellow_Fast_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Yellow_Fast_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Yellow_Fast_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Yellow_Fast_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Yellow_Fast_90ft.webm`,
                                },
                                normal: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Yellow_Normal_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Yellow_Normal_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Yellow_Normal_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Yellow_Normal_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Yellow_Normal_90ft.webm`,
                                },
                                slow: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Yellow_Slow_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Yellow_Slow_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Yellow_Slow_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Yellow_Slow_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_Yellow_Slow_90ft.webm`,
                                },
                            },
                            white: {
                                fast: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_White_Fast_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_White_Fast_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_White_Fast_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_White_Fast_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_White_Fast_90ft.webm`,
                                },
                                normal: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_White_Normal_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_White_Normal_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_White_Normal_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_White_Normal_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_White_Normal_90ft.webm`,
                                },
                                slow: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_White_Slow_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_White_Slow_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_White_Slow_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_White_Slow_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_White_Slow_90ft.webm`,
                                },
                            },
                            purpleblack: {
                                fast: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_PurpleBlack_Fast_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_PurpleBlack_Fast_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_PurpleBlack_Fast_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_PurpleBlack_Fast_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_PurpleBlack_Fast_90ft.webm`,
                                },
                                normal: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_PurpleBlack_Normal_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_PurpleBlack_Normal_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_PurpleBlack_Normal_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_PurpleBlack_Normal_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_PurpleBlack_Normal_90ft.webm`,
                                },
                                slow: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_PurpleBlack_Slow_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_PurpleBlack_Slow_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_PurpleBlack_Slow_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_PurpleBlack_Slow_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_PurpleBlack_Slow_90ft.webm`,
                                },
                            },
                            redblack: {
                                fast: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_RedBlack_Fast_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_RedBlack_Fast_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_RedBlack_Fast_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_RedBlack_Fast_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_RedBlack_Fast_90ft.webm`,
                                },
                                normal: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_RedBlack_Normal_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_RedBlack_Normal_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_RedBlack_Normal_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_RedBlack_Normal_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_RedBlack_Normal_90ft.webm`,
                                },
                                slow: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_RedBlack_Slow_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_RedBlack_Slow_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_RedBlack_Slow_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_RedBlack_Slow_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Physical/Medium/Attack_Ranged_Arrow_01_Physical_Medium_RedBlack_Slow_90ft.webm`,
                                },
                            },
                        },                                                   
                    },
                    twilight: {
                        heavy: {
                            blue: {
                                fast: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Twilight/Heavy/Attack_Ranged_Arrow_01_Twilight_Heavy_Blue_Fast_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Twilight/Heavy/Attack_Ranged_Arrow_01_Twilight_Heavy_Blue_Fast_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Twilight/Heavy/Attack_Ranged_Arrow_01_Twilight_Heavy_Blue_Fast_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Twilight/Heavy/Attack_Ranged_Arrow_01_Twilight_Heavy_Blue_Fast_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Twilight/Heavy/Attack_Ranged_Arrow_01_Twilight_Heavy_Blue_Fast_90ft.webm`,
                                },
                                normal: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Twilight/Heavy/Attack_Ranged_Arrow_01_Twilight_Heavy_Blue_Normal_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Twilight/Heavy/Attack_Ranged_Arrow_01_Twilight_Heavy_Blue_Normal_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Twilight/Heavy/Attack_Ranged_Arrow_01_Twilight_Heavy_Blue_Normal_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Twilight/Heavy/Attack_Ranged_Arrow_01_Twilight_Heavy_Blue_Normal_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Twilight/Heavy/Attack_Ranged_Arrow_01_Twilight_Heavy_Blue_Normal_90ft.webm`,
                                },
                                slow: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Twilight/Heavy/Attack_Ranged_Arrow_01_Twilight_Heavy_Blue_Slow_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Twilight/Heavy/Attack_Ranged_Arrow_01_Twilight_Heavy_Blue_Slow_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Twilight/Heavy/Attack_Ranged_Arrow_01_Twilight_Heavy_Blue_Slow_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Twilight/Heavy/Attack_Ranged_Arrow_01_Twilight_Heavy_Blue_Slow_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Twilight/Heavy/Attack_Ranged_Arrow_01_Twilight_Heavy_Blue_Slow_90ft.webm`,
                                },
                            },
                            black: {
                                fast: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Twilight/Heavy/Attack_Ranged_Arrow_01_Twilight_Heavy_Black_Fast_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Twilight/Heavy/Attack_Ranged_Arrow_01_Twilight_Heavy_Black_Fast_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Twilight/Heavy/Attack_Ranged_Arrow_01_Twilight_Heavy_Black_Fast_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Twilight/Heavy/Attack_Ranged_Arrow_01_Twilight_Heavy_Black_Fast_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Twilight/Heavy/Attack_Ranged_Arrow_01_Twilight_Heavy_Black_Fast_90ft.webm`,
                                },
                                normal: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Twilight/Heavy/Attack_Ranged_Arrow_01_Twilight_Heavy_Black_Normal_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Twilight/Heavy/Attack_Ranged_Arrow_01_Twilight_Heavy_Black_Normal_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Twilight/Heavy/Attack_Ranged_Arrow_01_Twilight_Heavy_Black_Normal_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Twilight/Heavy/Attack_Ranged_Arrow_01_Twilight_Heavy_Black_Normal_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Twilight/Heavy/Attack_Ranged_Arrow_01_Twilight_Heavy_Black_Normal_90ft.webm`,
                                },
                                slow: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Twilight/Heavy/Attack_Ranged_Arrow_01_Twilight_Heavy_Black_Slow_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Twilight/Heavy/Attack_Ranged_Arrow_01_Twilight_Heavy_Black_Slow_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Twilight/Heavy/Attack_Ranged_Arrow_01_Twilight_Heavy_Black_Slow_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Twilight/Heavy/Attack_Ranged_Arrow_01_Twilight_Heavy_Black_Slow_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Twilight/Heavy/Attack_Ranged_Arrow_01_Twilight_Heavy_Black_Slow_90ft.webm`,
                                },
                            },
                        },
                        light: {
                            blue: {
                                fast: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Twilight/Light/Attack_Ranged_Arrow_01_Twilight_Light_Blue_Fast_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Twilight/Light/Attack_Ranged_Arrow_01_Twilight_Light_Blue_Fast_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Twilight/Light/Attack_Ranged_Arrow_01_Twilight_Light_Blue_Fast_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Twilight/Light/Attack_Ranged_Arrow_01_Twilight_Light_Blue_Fast_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Twilight/Light/Attack_Ranged_Arrow_01_Twilight_Light_Blue_Fast_90ft.webm`,
                                },
                                normal: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Twilight/Light/Attack_Ranged_Arrow_01_Twilight_Light_Blue_Normal_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Twilight/Light/Attack_Ranged_Arrow_01_Twilight_Light_Blue_Normal_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Twilight/Light/Attack_Ranged_Arrow_01_Twilight_Light_Blue_Normal_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Twilight/Light/Attack_Ranged_Arrow_01_Twilight_Light_Blue_Normal_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Twilight/Light/Attack_Ranged_Arrow_01_Twilight_Light_Blue_Normal_90ft.webm`,
                                },
                                slow: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Twilight/Light/Attack_Ranged_Arrow_01_Twilight_Light_Blue_Slow_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Twilight/Light/Attack_Ranged_Arrow_01_Twilight_Light_Blue_Slow_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Twilight/Light/Attack_Ranged_Arrow_01_Twilight_Light_Blue_Slow_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Twilight/Light/Attack_Ranged_Arrow_01_Twilight_Light_Blue_Slow_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Twilight/Light/Attack_Ranged_Arrow_01_Twilight_Light_Blue_Slow_90ft.webm`,
                                },
                            },
                            black: {
                                fast: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Twilight/Light/Attack_Ranged_Arrow_01_Twilight_Light_Black_Fast_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Twilight/Light/Attack_Ranged_Arrow_01_Twilight_Light_Black_Fast_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Twilight/Light/Attack_Ranged_Arrow_01_Twilight_Light_Black_Fast_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Twilight/Light/Attack_Ranged_Arrow_01_Twilight_Light_Black_Fast_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Twilight/Light/Attack_Ranged_Arrow_01_Twilight_Light_Black_Fast_90ft.webm`,
                                },
                                normal: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Twilight/Light/Attack_Ranged_Arrow_01_Twilight_Light_Black_Normal_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Twilight/Light/Attack_Ranged_Arrow_01_Twilight_Light_Black_Normal_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Twilight/Light/Attack_Ranged_Arrow_01_Twilight_Light_Black_Normal_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Twilight/Light/Attack_Ranged_Arrow_01_Twilight_Light_Black_Normal_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Twilight/Light/Attack_Ranged_Arrow_01_Twilight_Light_Black_Normal_90ft.webm`,
                                },
                                slow: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Twilight/Light/Attack_Ranged_Arrow_01_Twilight_Light_Black_Slow_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Twilight/Light/Attack_Ranged_Arrow_01_Twilight_Light_Black_Slow_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Twilight/Light/Attack_Ranged_Arrow_01_Twilight_Light_Black_Slow_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Twilight/Light/Attack_Ranged_Arrow_01_Twilight_Light_Black_Slow_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Twilight/Light/Attack_Ranged_Arrow_01_Twilight_Light_Black_Slow_90ft.webm`,
                                },
                            },
                        },
                        medium: {
                            blue: {
                                fast: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Twilight/Medium/Attack_Ranged_Arrow_01_Twilight_Medium_Blue_Fast_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Twilight/Medium/Attack_Ranged_Arrow_01_Twilight_Medium_Blue_Fast_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Twilight/Medium/Attack_Ranged_Arrow_01_Twilight_Medium_Blue_Fast_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Twilight/Medium/Attack_Ranged_Arrow_01_Twilight_Medium_Blue_Fast_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Twilight/Medium/Attack_Ranged_Arrow_01_Twilight_Medium_Blue_Fast_90ft.webm`,
                                },
                                normal: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Twilight/Medium/Attack_Ranged_Arrow_01_Twilight_Medium_Blue_Normal_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Twilight/Medium/Attack_Ranged_Arrow_01_Twilight_Medium_Blue_Normal_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Twilight/Medium/Attack_Ranged_Arrow_01_Twilight_Medium_Blue_Normal_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Twilight/Medium/Attack_Ranged_Arrow_01_Twilight_Medium_Blue_Normal_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Twilight/Medium/Attack_Ranged_Arrow_01_Twilight_Medium_Blue_Normal_90ft.webm`,
                                },
                                slow: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Twilight/Medium/Attack_Ranged_Arrow_01_Twilight_Medium_Blue_Slow_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Twilight/Medium/Attack_Ranged_Arrow_01_Twilight_Medium_Blue_Slow_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Twilight/Medium/Attack_Ranged_Arrow_01_Twilight_Medium_Blue_Slow_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Twilight/Medium/Attack_Ranged_Arrow_01_Twilight_Medium_Blue_Slow_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Twilight/Medium/Attack_Ranged_Arrow_01_Twilight_Medium_Blue_Slow_90ft.webm`,
                                },
                            },
                            black: {
                                fast: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Twilight/Medium/Attack_Ranged_Arrow_01_Twilight_Medium_Black_Fast_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Twilight/Medium/Attack_Ranged_Arrow_01_Twilight_Medium_Black_Fast_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Twilight/Medium/Attack_Ranged_Arrow_01_Twilight_Medium_Black_Fast_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Twilight/Medium/Attack_Ranged_Arrow_01_Twilight_Medium_Black_Fast_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Twilight/Medium/Attack_Ranged_Arrow_01_Twilight_Medium_Black_Fast_90ft.webm`,
                                },
                                normal: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Twilight/Medium/Attack_Ranged_Arrow_01_Twilight_Medium_Black_Normal_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Twilight/Medium/Attack_Ranged_Arrow_01_Twilight_Medium_Black_Normal_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Twilight/Medium/Attack_Ranged_Arrow_01_Twilight_Medium_Black_Normal_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Twilight/Medium/Attack_Ranged_Arrow_01_Twilight_Medium_Black_Normal_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Twilight/Medium/Attack_Ranged_Arrow_01_Twilight_Medium_Black_Normal_90ft.webm`,
                                },
                                slow: {
                                    '05ft': `${path}/Attack/Ranged/Arrow/Twilight/Medium/Attack_Ranged_Arrow_01_Twilight_Medium_Black_Slow_05ft.webm`,
                                    '15ft': `${path}/Attack/Ranged/Arrow/Twilight/Medium/Attack_Ranged_Arrow_01_Twilight_Medium_Black_Slow_15ft.webm`,
                                    '30ft': `${path}/Attack/Ranged/Arrow/Twilight/Medium/Attack_Ranged_Arrow_01_Twilight_Medium_Black_Slow_30ft.webm`,
                                    '60ft': `${path}/Attack/Ranged/Arrow/Twilight/Medium/Attack_Ranged_Arrow_01_Twilight_Medium_Black_Slow_60ft.webm`,
                                    '90ft': `${path}/Attack/Ranged/Arrow/Twilight/Medium/Attack_Ranged_Arrow_01_Twilight_Medium_Black_Slow_90ft.webm`,
                                },
                            },
                        },                        
                    },
                },
                circle: {
                    shower: {
                        _markers: {
                            loop: { start: 500, end: 1000 }
                        },                        
                        physical: {
                            one_shot: {
                                blue: {
                                    'radius_10ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_Blue_10ft.webm`,
                                    'radius_20ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_Blue_20ft.webm`,
                                    'radius_30ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_Blue_30ft.webm`,
                                    'radius_60ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_Blue_60ft.webm`,
                                },
                                green: {
                                    'radius_10ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_Green_10ft.webm`,
                                    'radius_20ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_Green_20ft.webm`,
                                    'radius_30ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_Green_30ft.webm`,
                                    'radius_60ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_Green_60ft.webm`,
                                },
                                orange: {
                                    'radius_10ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_Orange_10ft.webm`,
                                    'radius_20ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_Orange_20ft.webm`,
                                    'radius_30ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_Orange_30ft.webm`,
                                    'radius_60ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_Orange_60ft.webm`,
                                },
                                purple: {
                                    'radius_10ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_Purple_10ft.webm`,
                                    'radius_20ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_Purple_20ft.webm`,
                                    'radius_30ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_Purple_30ft.webm`,
                                    'radius_60ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_Purple_60ft.webm`,
                                },
                                red: {
                                    'radius_10ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_Red_10ft.webm`,
                                    'radius_20ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_Red_20ft.webm`,
                                    'radius_30ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_Red_30ft.webm`,
                                    'radius_60ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_Red_60ft.webm`,
                                },
                                yellow: {
                                    'radius_10ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_Yellow_10ft.webm`,
                                    'radius_20ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_Yellow_20ft.webm`,
                                    'radius_30ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_Yellow_30ft.webm`,
                                    'radius_60ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_Yellow_60ft.webm`,
                                },
                                white: {
                                    'radius_10ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_White_10ft.webm`,
                                    'radius_20ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_White_20ft.webm`,
                                    'radius_30ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_White_30ft.webm`,
                                    'radius_60ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_White_60ft.webm`,
                                },
                                purpleblack: {
                                    'radius_10ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_PurpleBlack_10ft.webm`,
                                    'radius_20ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_PurpleBlack_20ft.webm`,
                                    'radius_30ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_PurpleBlack_30ft.webm`,
                                    'radius_60ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_PurpleBlack_60ft.webm`,
                                },
                                redblack: {
                                    'radius_10ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_RedBlack_10ft.webm`,
                                    'radius_20ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_RedBlack_20ft.webm`,
                                    'radius_30ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_RedBlack_30ft.webm`,
                                    'radius_60ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/OneShot/Attack_Ranged_Arrow_Circle_Shower_Physical_OneShot_RedBlack_60ft.webm`,
                                },
                            },
                            loop: {
                                blue: {
                                    'radius_10ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_Blue_10ft.webm`,
                                    'radius_20ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_Blue_20ft.webm`,
                                    'radius_30ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_Blue_30ft.webm`,
                                    'radius_60ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_Blue_60ft.webm`,
                                },
                                green: {
                                    'radius_10ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_Green_10ft.webm`,
                                    'radius_20ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_Green_20ft.webm`,
                                    'radius_30ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_Green_30ft.webm`,
                                    'radius_60ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_Green_60ft.webm`,
                                },
                                orange: {
                                    'radius_10ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_Orange_10ft.webm`,
                                    'radius_20ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_Orange_20ft.webm`,
                                    'radius_30ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_Orange_30ft.webm`,
                                    'radius_60ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_Orange_60ft.webm`,
                                },
                                purple: {
                                    'radius_10ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_Purple_10ft.webm`,
                                    'radius_20ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_Purple_20ft.webm`,
                                    'radius_30ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_Purple_30ft.webm`,
                                    'radius_60ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_Purple_60ft.webm`,
                                },
                                red: {
                                    'radius_10ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_Red_10ft.webm`,
                                    'radius_20ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_Red_20ft.webm`,
                                    'radius_30ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_Red_30ft.webm`,
                                    'radius_60ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_Red_60ft.webm`,
                                },
                                yellow: {
                                    'radius_10ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_Yellow_10ft.webm`,
                                    'radius_20ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_Yellow_20ft.webm`,
                                    'radius_30ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_Yellow_30ft.webm`,
                                    'radius_60ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_Yellow_60ft.webm`,
                                },
                                white: {
                                    'radius_10ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_White_10ft.webm`,
                                    'radius_20ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_White_20ft.webm`,
                                    'radius_30ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_White_30ft.webm`,
                                    'radius_60ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_White_60ft.webm`,
                                },
                                purpleblack: {
                                    'radius_10ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_PurpleBlack_10ft.webm`,
                                    'radius_20ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_PurpleBlack_20ft.webm`,
                                    'radius_30ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_PurpleBlack_30ft.webm`,
                                    'radius_60ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_PurpleBlack_60ft.webm`,
                                },
                                redblack: {
                                    'radius_10ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_RedBlack_10ft.webm`,
                                    'radius_20ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_RedBlack_20ft.webm`,
                                    'radius_30ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_RedBlack_30ft.webm`,
                                    'radius_60ft': `${path}/Attack/Ranged/Arrow/Circle/Shower/Physical/Loop/Attack_Ranged_Arrow_Circle_Shower_Physical_Loop_RedBlack_60ft.webm`,
                                },
                            },                            
                        },
                    },
                },
                cone: {
                    _template: 'cone',
                    thin: {
                        physical: {
                            blue: {
                                '15ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_Blue_15ft.webm`,
                                '30ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_Blue_30ft.webm`,
                                '60ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_Blue_60ft.webm`,
                                '90ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_Blue_90ft.webm`,
                            },
                            green: {
                                '15ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_Green_15ft.webm`,
                                '30ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_Green_30ft.webm`,
                                '60ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_Green_60ft.webm`,
                                '90ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_Green_90ft.webm`,
                            },
                            orange: {
                                '15ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_Orange_15ft.webm`,
                                '30ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_Orange_30ft.webm`,
                                '60ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_Orange_60ft.webm`,
                                '90ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_Orange_90ft.webm`,
                            },
                            purple: {
                                '15ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_Purple_15ft.webm`,
                                '30ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_Purple_30ft.webm`,
                                '60ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_Purple_60ft.webm`,
                                '90ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_Purple_90ft.webm`,
                            },
                            red: {
                                '15ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_Red_15ft.webm`,
                                '30ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_Red_30ft.webm`,
                                '60ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_Red_60ft.webm`,
                                '90ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_Red_90ft.webm`,
                            },
                            yellow: {
                                '15ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_Yellow_15ft.webm`,
                                '30ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_Yellow_30ft.webm`,
                                '60ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_Yellow_60ft.webm`,
                                '90ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_Yellow_90ft.webm`,
                            },
                            white: {
                                '15ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_White_15ft.webm`,
                                '30ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_White_30ft.webm`,
                                '60ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_White_60ft.webm`,
                                '90ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_White_90ft.webm`,
                            },
                            purpleblack: {
                                '15ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_PurpleBlack_15ft.webm`,
                                '30ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_PurpleBlack_30ft.webm`,
                                '60ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_PurpleBlack_60ft.webm`,
                                '90ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_PurpleBlack_90ft.webm`,
                            },
                            redblack: {
                                '15ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_RedBlack_15ft.webm`,
                                '30ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_RedBlack_30ft.webm`,
                                '60ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_RedBlack_60ft.webm`,
                                '90ft': `${path}/Attack/Ranged/Arrow/Cone/Thin/Physical/Attack_Ranged_Arrow_Cone_Thin_Physical_RedBlack_90ft.webm`,
                            },
                        },
                    },
                    wide: {
                        physical: {
                            blue: {
                                '15ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_Blue_15ft.webm`,
                                '30ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_Blue_30ft.webm`,
                                '60ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_Blue_60ft.webm`,
                                '90ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_Blue_90ft.webm`,
                            },
                            green: {
                                '15ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_Green_15ft.webm`,
                                '30ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_Green_30ft.webm`,
                                '60ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_Green_60ft.webm`,
                                '90ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_Green_90ft.webm`,
                            },
                            orange: {
                                '15ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_Orange_15ft.webm`,
                                '30ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_Orange_30ft.webm`,
                                '60ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_Orange_60ft.webm`,
                                '90ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_Orange_90ft.webm`,
                            },
                            purple: {
                                '15ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_Purple_15ft.webm`,
                                '30ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_Purple_30ft.webm`,
                                '60ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_Purple_60ft.webm`,
                                '90ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_Purple_90ft.webm`,
                            },
                            red: {
                                '15ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_Red_15ft.webm`,
                                '30ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_Red_30ft.webm`,
                                '60ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_Red_60ft.webm`,
                                '90ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_Red_90ft.webm`,
                            },
                            yellow: {
                                '15ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_Yellow_15ft.webm`,
                                '30ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_Yellow_30ft.webm`,
                                '60ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_Yellow_60ft.webm`,
                                '90ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_Yellow_90ft.webm`,
                            },
                            white: {
                                '15ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_White_15ft.webm`,
                                '30ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_White_30ft.webm`,
                                '60ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_White_60ft.webm`,
                                '90ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_White_90ft.webm`,
                            },
                            purpleblack: {
                                '15ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_PurpleBlack_15ft.webm`,
                                '30ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_PurpleBlack_30ft.webm`,
                                '60ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_PurpleBlack_60ft.webm`,
                                '90ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_PurpleBlack_90ft.webm`,
                            },
                            redblack: {
                                '15ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_RedBlack_15ft.webm`,
                                '30ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_RedBlack_30ft.webm`,
                                '60ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_RedBlack_60ft.webm`,
                                '90ft': `${path}/Attack/Ranged/Arrow/Cone/Wide/Physical/Attack_Ranged_Arrow_Cone_Wide_Physical_RedBlack_90ft.webm`,
                            },
                        },
                    },                    
                },
                ray: {
                    _template: 'ray_01',
                    physical: {
                        blue: {
                            '05ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_Blue_05ft.webm`,
                            '15ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_Blue_15ft.webm`,
                            '30ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_Blue_30ft.webm`,
                            '60ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_Blue_60ft.webm`,
                            '90ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_Blue_90ft.webm`,
                        },
                        green: {
                            '05ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_Green_05ft.webm`,
                            '15ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_Green_15ft.webm`,
                            '30ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_Green_30ft.webm`,
                            '60ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_Green_60ft.webm`,
                            '90ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_Green_90ft.webm`,
                        },
                        orange: {
                            '05ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_Orange_05ft.webm`,
                            '15ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_Orange_15ft.webm`,
                            '30ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_Orange_30ft.webm`,
                            '60ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_Orange_60ft.webm`,
                            '90ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_Orange_90ft.webm`,
                        },
                        purple: {
                            '05ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_Purple_05ft.webm`,
                            '15ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_Purple_15ft.webm`,
                            '30ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_Purple_30ft.webm`,
                            '60ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_Purple_60ft.webm`,
                            '90ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_Purple_90ft.webm`,
                        },
                        red: {
                            '05ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_Red_05ft.webm`,
                            '15ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_Red_15ft.webm`,
                            '30ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_Red_30ft.webm`,
                            '60ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_Red_60ft.webm`,
                            '90ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_Red_90ft.webm`,
                        },
                        yellow: {
                            '05ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_Yellow_05ft.webm`,
                            '15ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_Yellow_15ft.webm`,
                            '30ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_Yellow_30ft.webm`,
                            '60ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_Yellow_60ft.webm`,
                            '90ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_Yellow_90ft.webm`,
                        },
                        white: {
                            '05ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_White_05ft.webm`,
                            '15ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_White_15ft.webm`,
                            '30ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_White_30ft.webm`,
                            '60ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_White_60ft.webm`,
                            '90ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_White_90ft.webm`,
                        },
                        purpleblack: {
                            '05ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_PurpleBlack_05ft.webm`,
                            '15ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_PurpleBlack_15ft.webm`,
                            '30ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_PurpleBlack_30ft.webm`,
                            '60ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_PurpleBlack_60ft.webm`,
                            '90ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_PurpleBlack_90ft.webm`,
                        },
                        redblack: {
                            '05ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_RedBlack_05ft.webm`,
                            '15ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_RedBlack_15ft.webm`,
                            '30ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_RedBlack_30ft.webm`,
                            '60ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_RedBlack_60ft.webm`,
                            '90ft': `${path}/Attack/Ranged/Arrow/Ray/Physical/Attack_Ranged_Arrow_Ray_Physical_RedBlack_90ft.webm`,
                        },
                    },
                },               
            },
        },            
        touch: {
            generic: {
                '01': {
                    blue: `${path}/Attack/Touch/Generic/Attack_Touch_Generic_01_Blue.webm`,
                    green: `${path}/Attack/Touch/Generic/Attack_Touch_Generic_01_Green.webm`,
                    orange: `${path}/Attack/Touch/Generic/Attack_Touch_Generic_01_Orange.webm`,
                    purple: `${path}/Attack/Touch/Generic/Attack_Touch_Generic_01_Purple.webm`,
                    red: `${path}/Attack/Touch/Generic/Attack_Touch_Generic_01_Red.webm`,
                    yellow: `${path}/Attack/Touch/Generic/Attack_Touch_Generic_01_Yellow.webm`,
                    black: `${path}/Attack/Touch/Generic/Attack_Touch_Generic_01_Black.webm`,
                    white: `${path}/Attack/Touch/Generic/Attack_Touch_Generic_01_White.webm`,   
                },
            },
        },
    };
    //--------------------
    //AURA
    //--------------------
    database.aura = {
        filigree: {
            '01': {
                blue: `${path}/Aura/Filigree/Aura_Filigree_01_Blue.webm`,
                green: `${path}/Aura/Filigree/Aura_Filigree_01_Green.webm`,
                orange: `${path}/Aura/Filigree/Aura_Filigree_01_Orange.webm`,
                purple: `${path}/Aura/Filigree/Aura_Filigree_01_Purple.webm`,
                red: `${path}/Aura/Filigree/Aura_Filigree_01_Red.webm`,
                yellow: `${path}/Aura/Filigree/Aura_Filigree_01_Yellow.webm`,
                white: `${path}/Aura/Filigree/Aura_Filigree_01_White.webm`,
                bronze: `${path}/Aura/Filigree/Aura_Filigree_01_Bronze.webm`,
                gold: `${path}/Aura/Filigree/Aura_Filigree_01_Gold.webm`,
                iron: `${path}/Aura/Filigree/Aura_Filigree_01_Iron.webm`,
                rose_gold: `${path}/Aura/Filigree/Aura_Filigree_01_Rosegold.webm`,
                silver: `${path}/Aura/Filigree/Aura_Filigree_01_Silver.webm`,
            },
            '02': {
                blue: `${path}/Aura/Filigree/Aura_Filigree_02_Blue.webm`,
                green: `${path}/Aura/Filigree/Aura_Filigree_02_Green.webm`,
                orange: `${path}/Aura/Filigree/Aura_Filigree_02_Orange.webm`,
                purple: `${path}/Aura/Filigree/Aura_Filigree_02_Purple.webm`,
                red: `${path}/Aura/Filigree/Aura_Filigree_02_Red.webm`,
                yellow: `${path}/Aura/Filigree/Aura_Filigree_02_Yellow.webm`,
                white: `${path}/Aura/Filigree/Aura_Filigree_02_White.webm`,
                bronze: `${path}/Aura/Filigree/Aura_Filigree_02_Bronze.webm`,
                gold: `${path}/Aura/Filigree/Aura_Filigree_02_Gold.webm`,
                iron: `${path}/Aura/Filigree/Aura_Filigree_02_Iron.webm`,
                rose_gold: `${path}/Aura/Filigree/Aura_Filigree_02_Rosegold.webm`,
                silver: `${path}/Aura/Filigree/Aura_Filigree_02_Silver.webm`
            },
        },
        fire: {
            '01': {
                orange: `${path}/Aura/Fire/Aura_Fire_01_Orange.webm`,
            },
        },
        generic: {
            '01': {
                inflow: {
                    blue: `${path}/Aura/Generic/01/Aura_Generic_01_Inflow_Blue.webm`,
                    green: `${path}/Aura/Generic/01/Aura_Generic_01_Inflow_Green.webm`,
                    orange: `${path}/Aura/Generic/01/Aura_Generic_01_Inflow_Orange.webm`,
                    purple: `${path}/Aura/Generic/01/Aura_Generic_01_Inflow_Purple.webm`,
                    red: `${path}/Aura/Generic/01/Aura_Generic_01_Inflow_Red.webm`,
                    yellow: `${path}/Aura/Generic/01/Aura_Generic_01_Inflow_Yellow.webm`,
                    white: `${path}/Aura/Generic/01/Aura_Generic_01_Inflow_White.webm`,
                },
                outflow: {
                    blue: `${path}/Aura/Generic/01/Aura_Generic_01_Outflow_Blue.webm`,
                    green: `${path}/Aura/Generic/01/Aura_Generic_01_Outflow_Green.webm`,
                    orange: `${path}/Aura/Generic/01/Aura_Generic_01_Outflow_Orange.webm`,
                    purple: `${path}/Aura/Generic/01/Aura_Generic_01_Outflow_Purple.webm`,
                    red: `${path}/Aura/Generic/01/Aura_Generic_01_Outflow_Red.webm`,
                    yellow: `${path}/Aura/Generic/01/Aura_Generic_01_Outflow_Yellow.webm`,
                    white: `${path}/Aura/Generic/01/Aura_Generic_01_Outflow_White.webm`
                },
            },
            '02': {
                inflow: {
                    blue: `${path}/Aura/Generic/02/Aura_Generic_02_Inflow_Blue.webm`,
                    green: `${path}/Aura/Generic/02/Aura_Generic_02_Inflow_Green.webm`,
                    orange: `${path}/Aura/Generic/02/Aura_Generic_02_Inflow_Orange.webm`,
                    purple: `${path}/Aura/Generic/02/Aura_Generic_02_Inflow_Purple.webm`,
                    red: `${path}/Aura/Generic/02/Aura_Generic_02_Inflow_Red.webm`,
                    yellow: `${path}/Aura/Generic/02/Aura_Generic_02_Inflow_Yellow.webm`,
                    white: `${path}/Aura/Generic/02/Aura_Generic_02_Inflow_White.webm`,
                },
                outflow: {
                    blue: `${path}/Aura/Generic/02/Aura_Generic_02_Outflow_Blue.webm`,
                    green: `${path}/Aura/Generic/02/Aura_Generic_02_Outflow_Green.webm`,
                    orange: `${path}/Aura/Generic/02/Aura_Generic_02_Outflow_Orange.webm`,
                    purple: `${path}/Aura/Generic/02/Aura_Generic_02_Outflow_Purple.webm`,
                    red: `${path}/Aura/Generic/02/Aura_Generic_02_Outflow_Red.webm`,
                    yellow: `${path}/Aura/Generic/02/Aura_Generic_02_Outflow_Yellow.webm`,
                    white: `${path}/Aura/Generic/02/Aura_Generic_02_Outflow_White.webm`
                }
            },
            '03': {
                inflow: {
                    blue: `${path}/Aura/Generic/03/Aura_Generic_03_Inflow_Blue.webm`,
                    green: `${path}/Aura/Generic/03/Aura_Generic_03_Inflow_Green.webm`,
                    orange: `${path}/Aura/Generic/03/Aura_Generic_03_Inflow_Orange.webm`,
                    purple: `${path}/Aura/Generic/03/Aura_Generic_03_Inflow_Purple.webm`,
                    red: `${path}/Aura/Generic/03/Aura_Generic_03_Inflow_Red.webm`,
                    yellow: `${path}/Aura/Generic/03/Aura_Generic_03_Inflow_Yellow.webm`,
                    white: `${path}/Aura/Generic/03/Aura_Generic_03_Inflow_White.webm`,
                },
                outflow: {
                    blue: `${path}/Aura/Generic/03/Aura_Generic_03_Outflow_Blue.webm`,
                    green: `${path}/Aura/Generic/03/Aura_Generic_03_Outflow_Green.webm`,
                    orange: `${path}/Aura/Generic/03/Aura_Generic_03_Outflow_Orange.webm`,
                    purple: `${path}/Aura/Generic/03/Aura_Generic_03_Outflow_Purple.webm`,
                    red: `${path}/Aura/Generic/03/Aura_Generic_03_Outflow_Red.webm`,
                    yellow: `${path}/Aura/Generic/03/Aura_Generic_03_Outflow_Yellow.webm`,
                    white: `${path}/Aura/Generic/03/Aura_Generic_03_Outflow_White.webm`
                }
            },
            '04': {
                inflow: {
                    blue: `${path}/Aura/Generic/04/Aura_Generic_04_Inflow_Blue.webm`,
                    green: `${path}/Aura/Generic/04/Aura_Generic_04_Inflow_Green.webm`,
                    orange: `${path}/Aura/Generic/04/Aura_Generic_04_Inflow_Orange.webm`,
                    purple: `${path}/Aura/Generic/04/Aura_Generic_04_Inflow_Purple.webm`,
                    red: `${path}/Aura/Generic/04/Aura_Generic_04_Inflow_Red.webm`,
                    yellow: `${path}/Aura/Generic/04/Aura_Generic_04_Inflow_Yellow.webm`,
                    white: `${path}/Aura/Generic/04/Aura_Generic_04_Inflow_White.webm`,
                },
                outflow: {
                    blue: `${path}/Aura/Generic/04/Aura_Generic_04_Outflow_Blue.webm`,
                    green: `${path}/Aura/Generic/04/Aura_Generic_04_Outflow_Green.webm`,
                    orange: `${path}/Aura/Generic/04/Aura_Generic_04_Outflow_Orange.webm`,
                    purple: `${path}/Aura/Generic/04/Aura_Generic_04_Outflow_Purple.webm`,
                    red: `${path}/Aura/Generic/04/Aura_Generic_04_Outflow_Red.webm`,
                    yellow: `${path}/Aura/Generic/04/Aura_Generic_04_Outflow_Yellow.webm`,
                    white: `${path}/Aura/Generic/04/Aura_Generic_04_Outflow_White.webm`
                }
            },
            '05': {
                inflow: {
                    blue: `${path}/Aura/Generic/05/Aura_Generic_05_Inflow_Blue.webm`,
                    green: `${path}/Aura/Generic/05/Aura_Generic_05_Inflow_Green.webm`,
                    orange: `${path}/Aura/Generic/05/Aura_Generic_05_Inflow_Orange.webm`,
                    purple: `${path}/Aura/Generic/05/Aura_Generic_05_Inflow_Purple.webm`,
                    red: `${path}/Aura/Generic/05/Aura_Generic_05_Inflow_Red.webm`,
                    yellow: `${path}/Aura/Generic/05/Aura_Generic_05_Inflow_Yellow.webm`,
                    white: `${path}/Aura/Generic/05/Aura_Generic_05_Inflow_White.webm`,
                },
                outflow: {
                    blue: `${path}/Aura/Generic/05/Aura_Generic_05_Outflow_Blue.webm`,
                    green: `${path}/Aura/Generic/05/Aura_Generic_05_Outflow_Green.webm`,
                    orange: `${path}/Aura/Generic/05/Aura_Generic_05_Outflow_Orange.webm`,
                    purple: `${path}/Aura/Generic/05/Aura_Generic_05_Outflow_Purple.webm`,
                    red: `${path}/Aura/Generic/05/Aura_Generic_05_Outflow_Red.webm`,
                    yellow: `${path}/Aura/Generic/05/Aura_Generic_05_Outflow_Yellow.webm`,
                    white: `${path}/Aura/Generic/05/Aura_Generic_05_Outflow_White.webm`
                }
            }
        },
        twilight: {
            _markers: {
                loop: { start: 750, end: 3250 }
            },            
            '01': {
                blue: `${path}/Aura/Twilight/Aura_Twilight_01_Blue.webm`,
                black: `${path}/Aura/Twilight/Aura_Twilight_01_Black.webm`,
            },
            '02': {
                blue: `${path}/Aura/Twilight/Aura_Twilight_02_Blue.webm`,
                black: `${path}/Aura/Twilight/Aura_Twilight_02_Black.webm`,
            },
            '03': {
                blue: `${path}/Aura/Twilight/Aura_Twilight_03_Blue.webm`,
                black: `${path}/Aura/Twilight/Aura_Twilight_03_Black.webm`,
            },
        },
        water: {
            '01': {
                blue: `${path}/Aura/Water/Aura_Water_01_Blue.webm`,
            },
        },
        token: {
            generic: {
                '01': {
                    _markers: {
                        loop: { start: 500, end: 2500 }
                    },
                    blue: `${path}/Aura/Token/Generic/Aura_Token_Generic_01_Blue.webm`,
                    green: `${path}/Aura/Token/Generic/Aura_Token_Generic_01_Green.webm`,
                    orange: `${path}/Aura/Token/Generic/Aura_Token_Generic_01_Orange.webm`,
                    purple: `${path}/Aura/Token/Generic/Aura_Token_Generic_01_Purple.webm`,
                    red: `${path}/Aura/Token/Generic/Aura_Token_Generic_01_Red.webm`,
                    yellow: `${path}/Aura/Token/Generic/Aura_Token_Generic_01_Yellow.webm`,
                    black: `${path}/Aura/Token/Generic/Aura_Token_Generic_01_Black.webm`,
                    white: `${path}/Aura/Token/Generic/Aura_Token_Generic_01_White.webm`,
                    rainbow: `${path}/Aura/Token/Generic/Aura_Token_Generic_01_Rainbow.webm`,
                    bluewhite: `${path}/Aura/Token/Generic/Aura_Token_Generic_01_BlueWhite.webm`,
                    purpleblack: `${path}/Aura/Token/Generic/Aura_Token_Generic_01_PurpleBlack.webm`,
                    redblack: `${path}/Aura/Token/Generic/Aura_Token_Generic_01_RedBlack.webm`,
                    redorange: `${path}/Aura/Token/Generic/Aura_Token_Generic_01_RedOrange.webm`,
                },
                '02': {
                    _markers: {
                        loop: { start: 500, end: 2500 }
                    },
                    blue: `${path}/Aura/Token/Generic/Aura_Token_Generic_02_Blue.webm`,
                    green: `${path}/Aura/Token/Generic/Aura_Token_Generic_02_Green.webm`,
                    orange: `${path}/Aura/Token/Generic/Aura_Token_Generic_02_Orange.webm`,
                    purple: `${path}/Aura/Token/Generic/Aura_Token_Generic_02_Purple.webm`,
                    red: `${path}/Aura/Token/Generic/Aura_Token_Generic_02_Red.webm`,
                    yellow: `${path}/Aura/Token/Generic/Aura_Token_Generic_02_Yellow.webm`,
                    black: `${path}/Aura/Token/Generic/Aura_Token_Generic_02_Black.webm`,
                    white: `${path}/Aura/Token/Generic/Aura_Token_Generic_02_White.webm`,
                    rainbow: `${path}/Aura/Token/Generic/Aura_Token_Generic_02_Rainbow.webm`,
                    bluewhite: `${path}/Aura/Token/Generic/Aura_Token_Generic_02_BlueWhite.webm`,
                    purpleblack: `${path}/Aura/Token/Generic/Aura_Token_Generic_02_PurpleBlack.webm`,
                    redblack: `${path}/Aura/Token/Generic/Aura_Token_Generic_02_RedBlack.webm`,
                    redorange: `${path}/Aura/Token/Generic/Aura_Token_Generic_02_RedOrange.webm`,
                },
                cursed_energy: {
                    '01': {
                        _markers: {
                            loop: { start: 500, end: 2500 }
                        },
                        blue: `${path}/Aura/Token/Generic/Cursed_Energy/Aura_Token_Generic_Cursed_Energy_01_Blue.webm`,
                        pink: `${path}/Aura/Token/Generic/Cursed_Energy/Aura_Token_Generic_Cursed_Energy_01_Pink.webm`,
                        purple: `${path}/Aura/Token/Generic/Cursed_Energy/Aura_Token_Generic_Cursed_Energy_01_Purple.webm`,
                        red: `${path}/Aura/Token/Generic/Cursed_Energy/Aura_Token_Generic_Cursed_Energy_01_Red.webm`,
                        teal: `${path}/Aura/Token/Generic/Cursed_Energy/Aura_Token_Generic_Cursed_Energy_01_Teal.webm`,
                    },  
                    '02': {
                        _markers: {
                            loop: { start: 500, end: 2500 }
                        },
                        blue: `${path}/Aura/Token/Generic/Cursed_Energy/Aura_Token_Generic_Cursed_Energy_02_Blue.webm`,
                        pink: `${path}/Aura/Token/Generic/Cursed_Energy/Aura_Token_Generic_Cursed_Energy_02_Pink.webm`,
                        purple: `${path}/Aura/Token/Generic/Cursed_Energy/Aura_Token_Generic_Cursed_Energy_02_Purple.webm`,
                        red: `${path}/Aura/Token/Generic/Cursed_Energy/Aura_Token_Generic_Cursed_Energy_02_Red.webm`,
                        teal: `${path}/Aura/Token/Generic/Cursed_Energy/Aura_Token_Generic_Cursed_Energy_02_Teal.webm`,
                    },
                },
            },
            ribbon: {
                '01': {
                    blue: `${path}/Aura/Token/Ribbon/Aura_Token_Ribbon_01_Blue.webm`,
                    green: `${path}/Aura/Token/Ribbon/Aura_Token_Ribbon_01_Green.webm`,
                    purple: `${path}/Aura/Token/Ribbon/Aura_Token_Ribbon_01_Purple.webm`,
                    red: `${path}/Aura/Token/Ribbon/Aura_Token_Ribbon_01_Red.webm`,
                    teal: `${path}/Aura/Token/Ribbon/Aura_Token_Ribbon_01_Teal.webm`,
                    darkpurple: `${path}/Aura/Token/Ribbon/Aura_Token_Ribbon_01_Darkpurple.webm`,
                },
                '02': {
                    blue: `${path}/Aura/Token/Ribbon/Aura_Token_Ribbon_02_Blue.webm`,
                    green: `${path}/Aura/Token/Ribbon/Aura_Token_Ribbon_02_Green.webm`,
                    purple: `${path}/Aura/Token/Ribbon/Aura_Token_Ribbon_02_Purple.webm`,
                    red: `${path}/Aura/Token/Ribbon/Aura_Token_Ribbon_02_Red.webm`,
                    teal: `${path}/Aura/Token/Ribbon/Aura_Token_Ribbon_02_Teal.webm`,
                    darkpurple: `${path}/Aura/Token/Ribbon/Aura_Token_Ribbon_02_Darkpurple.webm`,
                },
            },
            twilight: {
                _markers: {
                    loop: { start: 750, end: 2250 }
                },                   
                '01': {
                    blue: `${path}/Aura/Token/Twilight/Aura_Token_Twilight_01_Blue.webm`,
                    black: `${path}/Aura/Token/Twilight/Aura_Token_Twilight_01_Black.webm`,
                },
                '02': {
                    blue: `${path}/Aura/Token/Twilight/Aura_Token_Twilight_02_Blue.webm`,
                    black: `${path}/Aura/Token/Twilight/Aura_Token_Twilight_02_Black.webm`,
                },
                '03': {
                    blue: `${path}/Aura/Token/Twilight/Aura_Token_Twilight_03_Blue.webm`,
                    black: `${path}/Aura/Token/Twilight/Aura_Token_Twilight_03_Black.webm`,
                },
                '04': {
                    blue: `${path}/Aura/Token/Twilight/Aura_Token_Twilight_04_Blue.webm`,
                    black: `${path}/Aura/Token/Twilight/Aura_Token_Twilight_04_Black.webm`,
                },   
            },
        },
    };    
    //--------------------
    //BUFF
    //--------------------
    database.buff = {
        one_shot: {
            attack: {
                blue: `${path}/Buff/OneShot/Buff_Attack_Blue.webm`,
                green: `${path}/Buff/OneShot/Buff_Attack_Green.webm`,
                orange: `${path}/Buff/OneShot/Buff_Attack_Orange.webm`,
                red: `${path}/Buff/OneShot/Buff_Attack_Red.webm`,
            },
            defense: {
                blue: `${path}/Buff/OneShot/Buff_Defense_Blue.webm`,
                green: `${path}/Buff/OneShot/Buff_Defense_Green.webm`,
                orange: `${path}/Buff/OneShot/Buff_Defense_Orange.webm`,
                red: `${path}/Buff/OneShot/Buff_Defense_Red.webm`,
            },
            health: {
                blue: `${path}/Buff/OneShot/Buff_Health_Blue.webm`,
                green: `${path}/Buff/OneShot/Buff_Health_Green.webm`,
                orange: `${path}/Buff/OneShot/Buff_Health_Orange.webm`,
                red: `${path}/Buff/OneShot/Buff_Health_Red.webm`,
            },
            simple: {
                blue: `${path}/Buff/OneShot/Buff_Simple_Blue.webm`,
                green: `${path}/Buff/OneShot/Buff_Simple_Green.webm`,
                orange: `${path}/Buff/OneShot/Buff_Simple_Orange.webm`,
                red: `${path}/Buff/OneShot/Buff_Simple_Red.webm`,
            },
            sphere: {
                blue: `${path}/Buff/OneShot/Buff_Sphere_Blue.webm`,
                green: `${path}/Buff/OneShot/Buff_Sphere_Green.webm`,
                orange: `${path}/Buff/OneShot/Buff_Sphere_Orange.webm`,
                red: `${path}/Buff/OneShot/Buff_Sphere_Red.webm`,
            },
        },
        loop:{
           attack: {
                blue: `${path}/Buff/Loop/Buff_Loop_Attack_Blue.webm`,
                green: `${path}/Buff/Loop/Buff_Loop_Attack_Green.webm`,
                orange: `${path}/Buff/Loop/Buff_Loop_Attack_Orange.webm`,
                red: `${path}/Buff/Loop/Buff_Loop_Attack_Red.webm`,
            },
            defense: {
                blue: `${path}/Buff/Loop/Buff_Loop_Defense_Blue.webm`,
                green: `${path}/Buff/Loop/Buff_Loop_Defense_Green.webm`,
                orange: `${path}/Buff/Loop/Buff_Loop_Defense_Orange.webm`,
                red: `${path}/Buff/Loop/Buff_Loop_Defense_Red.webm`,
            },
            health: {
                blue: `${path}/Buff/Loop/Buff_Loop_Health_Blue.webm`,
                green: `${path}/Buff/Loop/Buff_Loop_Health_Green.webm`,
                orange: `${path}/Buff/Loop/Buff_Loop_Health_Orange.webm`,
                red: `${path}/Buff/Loop/Buff_Loop_Health_Red.webm`,
            },
            simple: {
                blue: `${path}/Buff/Loop/Buff_Loop_Simple_Blue.webm`,
                green: `${path}/Buff/Loop/Buff_Loop_Simple_Green.webm`,
                orange: `${path}/Buff/Loop/Buff_Loop_Simple_Orange.webm`,
                red: `${path}/Buff/Loop/Buff_Loop_Simple_Red.webm`,
            },
            sphere: {
                blue: `${path}/Buff/Loop/Buff_Loop_Sphere_Blue.webm`,
                green: `${path}/Buff/Loop/Buff_Loop_Sphere_Green.webm`,
                orange: `${path}/Buff/Loop/Buff_Loop_Sphere_Orange.webm`,
                red: `${path}/Buff/Loop/Buff_Loop_Sphere_Red.webm`,
            }, 
        },
    };
    //--------------------
    //BURN
    //--------------------
    database.burn = {
        embers: {
            blue: `${path}/Burn/Embers/Burn_Embers_Blue.webm`,
            green: `${path}/Burn/Embers/Burn_Embers_Green.webm`,
            orange: `${path}/Burn/Embers/Burn_Embers_Orange.webm`,
            purple: `${path}/Burn/Embers/Burn_Embers_Purple.webm`,
            red: `${path}/Burn/Embers/Burn_Embers_Red.webm`,
            yellow: `${path}/Burn/Embers/Burn_Embers_Yellow.webm`,
        },
        token_mask: {
            blue: {
                fast: {
                    '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Blue_Fast.webm`,
                    '02': `${path}/Burn/Token_Mask/Burn_TokenMask_02_Blue_Fast.webm`,
                    '03': `${path}/Burn/Token_Mask/Burn_TokenMask_03_Blue_Fast.webm`,
                },
                normal: {
                    '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Blue_Normal.webm`,
                    '02': `${path}/Burn/Token_Mask/Burn_TokenMask_02_Blue_Normal.webm`,
                    '03': `${path}/Burn/Token_Mask/Burn_TokenMask_03_Blue_Normal.webm`,
                },
                slow: {
                    '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Blue_Slow.webm`,
                    '02': `${path}/Burn/Token_Mask/Burn_TokenMask_02_Blue_Slow.webm`,
                    '03': `${path}/Burn/Token_Mask/Burn_TokenMask_03_Blue_Slow.webm`,
                },
                no_base:{
                    fast: {
                        '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Blue_Fast_NoBase.webm`,
                        '02': `${path}/Burn/Token_Mask/Burn_TokenMask_02_Blue_Fast_NoBase.webm`,
                        '03': `${path}/Burn/Token_Mask/Burn_TokenMask_03_Blue_Fast_NoBase.webm`,
                    },
                    normal: {
                        '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Blue_Normal_NoBase.webm`,
                        '02': `${path}/Burn/Token_Mask/Burn_TokenMask_02_Blue_Normal_NoBase.webm`,
                        '03': `${path}/Burn/Token_Mask/Burn_TokenMask_03_Blue_Normal_NoBase.webm`,
                    },
                    slow: {
                        '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Blue_Slow_NoBase.webm`,
                        '02': `${path}/Burn/Token_Mask/Burn_TokenMask_02_Blue_Slow_NoBase.webm`,
                        '03': `${path}/Burn/Token_Mask/Burn_TokenMask_03_Blue_Slow_NoBase.webm`,
                    },
                },                
            },
            green: {
                fast: {
                    '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Green_Fast.webm`,
                    '02': `${path}/Burn/Token_Mask/Burn_TokenMask_02_Green_Fast.webm`,
                    '03': `${path}/Burn/Token_Mask/Burn_TokenMask_03_Green_Fast.webm`,
                },
                normal: {
                    '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Green_Normal.webm`,
                    '02': `${path}/Burn/Token_Mask/Burn_TokenMask_02_Green_Normal.webm`,
                    '03': `${path}/Burn/Token_Mask/Burn_TokenMask_03_Green_Normal.webm`,
                },
                slow: {
                    '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Green_Slow.webm`,
                    '02': `${path}/Burn/Token_Mask/Burn_TokenMask_02_Green_Slow.webm`,
                    '03': `${path}/Burn/Token_Mask/Burn_TokenMask_03_Green_Slow.webm`,
                },
                no_base:{
                    fast: {
                        '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Green_Fast_NoBase.webm`,
                        '02': `${path}/Burn/Token_Mask/Burn_TokenMask_02_Green_Fast_NoBase.webm`,
                        '03': `${path}/Burn/Token_Mask/Burn_TokenMask_03_Green_Fast_NoBase.webm`,
                    },
                    normal: {
                        '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Green_Normal_NoBase.webm`,
                        '02': `${path}/Burn/Token_Mask/Burn_TokenMask_02_Green_Normal_NoBase.webm`,
                        '03': `${path}/Burn/Token_Mask/Burn_TokenMask_03_Green_Normal_NoBase.webm`,
                    },
                    slow: {
                        '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Green_Slow_NoBase.webm`,
                        '02': `${path}/Burn/Token_Mask/Burn_TokenMask_02_Green_Slow_NoBase.webm`,
                        '03': `${path}/Burn/Token_Mask/Burn_TokenMask_03_Green_Slow_NoBase.webm`,
                    },
                },                                  
            },
            orange: {
                fast: {
                    '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Orange_Fast.webm`,
                    '02': `${path}/Burn/Token_Mask/Burn_TokenMask_02_Orange_Fast.webm`,
                    '03': `${path}/Burn/Token_Mask/Burn_TokenMask_03_Orange_Fast.webm`,
                },
                normal: {
                    '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Orange_Normal.webm`,
                    '02': `${path}/Burn/Token_Mask/Burn_TokenMask_02_Orange_Normal.webm`,
                    '03': `${path}/Burn/Token_Mask/Burn_TokenMask_03_Orange_Normal.webm`,
                },
                slow: {
                    '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Orange_Slow.webm`,
                    '02': `${path}/Burn/Token_Mask/Burn_TokenMask_02_Orange_Slow.webm`,
                    '03': `${path}/Burn/Token_Mask/Burn_TokenMask_03_Orange_Slow.webm`,
                },
                no_base:{
                    fast: {
                        '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Orange_Fast_NoBase.webm`,
                        '02': `${path}/Burn/Token_Mask/Burn_TokenMask_02_Orange_Fast_NoBase.webm`,
                        '03': `${path}/Burn/Token_Mask/Burn_TokenMask_03_Orange_Fast_NoBase.webm`,
                    },
                    normal: {
                        '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Orange_Normal_NoBase.webm`,
                        '02': `${path}/Burn/Token_Mask/Burn_TokenMask_02_Orange_Normal_NoBase.webm`,
                        '03': `${path}/Burn/Token_Mask/Burn_TokenMask_03_Orange_Normal_NoBase.webm`,
                    },
                    slow: {
                        '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Orange_Slow_NoBase.webm`,
                        '02': `${path}/Burn/Token_Mask/Burn_TokenMask_02_Orange_Slow_NoBase.webm`,
                        '03': `${path}/Burn/Token_Mask/Burn_TokenMask_03_Orange_Slow_NoBase.webm`,
                    },
                },                                  
            },
            purple: {
                fast: {
                    '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Purple_Fast.webm`,
                    '02': `${path}/Burn/Token_Mask/Burn_TokenMask_02_Purple_Fast.webm`,
                    '03': `${path}/Burn/Token_Mask/Burn_TokenMask_03_Purple_Fast.webm`,
                },
                normal: {
                    '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Purple_Normal.webm`,
                    '02': `${path}/Burn/Token_Mask/Burn_TokenMask_02_Purple_Normal.webm`,
                    '03': `${path}/Burn/Token_Mask/Burn_TokenMask_03_Purple_Normal.webm`,
                },
                slow: {
                    '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Purple_Slow.webm`,
                    '02': `${path}/Burn/Token_Mask/Burn_TokenMask_02_Purple_Slow.webm`,
                    '03': `${path}/Burn/Token_Mask/Burn_TokenMask_03_Purple_Slow.webm`,
                },
                no_base:{
                    fast: {
                        '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Purple_Fast_NoBase.webm`,
                        '02': `${path}/Burn/Token_Mask/Burn_TokenMask_02_Purple_Fast_NoBase.webm`,
                        '03': `${path}/Burn/Token_Mask/Burn_TokenMask_03_Purple_Fast_NoBase.webm`,
                    },
                    normal: {
                        '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Purple_Normal_NoBase.webm`,
                        '02': `${path}/Burn/Token_Mask/Burn_TokenMask_02_Purple_Normal_NoBase.webm`,
                        '03': `${path}/Burn/Token_Mask/Burn_TokenMask_03_Purple_Normal_NoBase.webm`,
                    },
                    slow: {
                        '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Purple_Slow_NoBase.webm`,
                        '02': `${path}/Burn/Token_Mask/Burn_TokenMask_02_Purple_Slow_NoBase.webm`,
                        '03': `${path}/Burn/Token_Mask/Burn_TokenMask_03_Purple_Slow_NoBase.webm`,
                    },
                },                  
            },
            red: {
                fast: {
                    '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Red_Fast.webm`,
                    '02': `${path}/Burn/Token_Mask/Burn_TokenMask_02_Red_Fast.webm`,
                    '03': `${path}/Burn/Token_Mask/Burn_TokenMask_03_Red_Fast.webm`,
                },
                normal: {
                    '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Red_Normal.webm`,
                    '02': `${path}/Burn/Token_Mask/Burn_TokenMask_02_Red_Normal.webm`,
                    '03': `${path}/Burn/Token_Mask/Burn_TokenMask_03_Red_Normal.webm`,
                },
                slow: {
                    '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Red_Slow.webm`,
                    '02': `${path}/Burn/Token_Mask/Burn_TokenMask_02_Red_Slow.webm`,
                    '03': `${path}/Burn/Token_Mask/Burn_TokenMask_03_Red_Slow.webm`,
                },
                no_base:{
                    fast: {
                        '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Red_Fast_NoBase.webm`,
                        '02': `${path}/Burn/Token_Mask/Burn_TokenMask_02_Red_Fast_NoBase.webm`,
                        '03': `${path}/Burn/Token_Mask/Burn_TokenMask_03_Red_Fast_NoBase.webm`,
                    },
                    normal: {
                        '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Red_Normal_NoBase.webm`,
                        '02': `${path}/Burn/Token_Mask/Burn_TokenMask_02_Red_Normal_NoBase.webm`,
                        '03': `${path}/Burn/Token_Mask/Burn_TokenMask_03_Red_Normal_NoBase.webm`,
                    },
                    slow: {
                        '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Red_Slow_NoBase.webm`,
                        '02': `${path}/Burn/Token_Mask/Burn_TokenMask_02_Red_Slow_NoBase.webm`,
                        '03': `${path}/Burn/Token_Mask/Burn_TokenMask_03_Red_Slow_NoBase.webm`,
                    },
                },                  
            },
            yellow: {
                fast: {    
                    '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Yellow_Fast.webm`,
                    '02': `${path}/Burn/Token_Mask/Burn_TokenMask_02_Yellow_Fast.webm`,
                    '03': `${path}/Burn/Token_Mask/Burn_TokenMask_03_Yellow_Fast.webm`,
                },
                normal: {
                    '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Yellow_Normal.webm`,
                    '02': `${path}/Burn/Token_Mask/Burn_TokenMask_02_Yellow_Normal.webm`,
                    '03': `${path}/Burn/Token_Mask/Burn_TokenMask_03_Yellow_Normal.webm`,
                },
                slow: {
                    '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Yellow_Slow.webm`,
                    '02': `${path}/Burn/Token_Mask/Burn_TokenMask_02_Yellow_Slow.webm`,
                    '03': `${path}/Burn/Token_Mask/Burn_TokenMask_03_Yellow_Slow.webm`,
                },
                no_base:{
                    fast: {
                        '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Yellow_Fast_NoBase.webm`,
                        '02': `${path}/Burn/Token_Mask/Burn_TokenMask_02_Yellow_Fast_NoBase.webm`,
                        '03': `${path}/Burn/Token_Mask/Burn_TokenMask_03_Yellow_Fast_NoBase.webm`,
                    },
                    normal: {
                        '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Yellow_Normal_NoBase.webm`,
                        '02': `${path}/Burn/Token_Mask/Burn_TokenMask_02_Yellow_Normal_NoBase.webm`,
                        '03': `${path}/Burn/Token_Mask/Burn_TokenMask_03_Yellow_Normal_NoBase.webm`,
                    },
                    slow: {
                        '01': `${path}/Burn/Token_Mask/Burn_TokenMask_01_Yellow_Slow_NoBase.webm`,
                        '02': `${path}/Burn/Token_Mask/Burn_TokenMask_02_Yellow_Slow_NoBase.webm`,
                        '03': `${path}/Burn/Token_Mask/Burn_TokenMask_03_Yellow_Slow_NoBase.webm`,
                    },
                },                  
            },
        },
    };

    //--------------------
    //CASTING
    //--------------------
    database.casting = {
        air: {
            '01': {
                center: {
                    one_shot: {
                        blue: `${path}/Casting/Air/01/Center/OneShot/Casting_Air_01_Center_OneShot_Blue.webm`,
                        green: `${path}/Casting/Air/01/Center/OneShot/Casting_Air_01_Center_OneShot_Green.webm`,
                        tan: `${path}/Casting/Air/01/Center/OneShot/Casting_Air_01_Center_OneShot_Tan.webm`,
                        white: `${path}/Casting/Air/01/Center/OneShot/Casting_Air_01_Center_OneShot_White.webm`,
                        whiteblue: `${path}/Casting/Air/01/Center/OneShot/Casting_Air_01_Center_OneShot_WhiteBlue.webm`,
                    },
                    loop: {
                        _markers: {
                            loop: { start: 750, end: 1250 },
                            forcedEnd: 1250,    
                        },
                        blue: `${path}/Casting/Air/01/Center/Loop/Casting_Air_01_Center_Loop_Blue.webm`,
                        green: `${path}/Casting/Air/01/Center/Loop/Casting_Air_01_Center_Loop_Green.webm`,                        
                        tan: `${path}/Casting/Air/01/Center/Loop/Casting_Air_01_Center_Loop_Tan.webm`,
                        white: `${path}/Casting/Air/01/Center/Loop/Casting_Air_01_Center_Loop_White.webm`,
                        whiteblue: `${path}/Casting/Air/01/Center/Loop/Casting_Air_01_Center_Loop_WhiteBlue.webm`,
                    },
                },
                side: {
                    one_shot: {
                        blue: `${path}/Casting/Air/01/Side/OneShot/Casting_Air_01_Side_OneShot_Blue.webm`,
                        green: `${path}/Casting/Air/01/Side/OneShot/Casting_Air_01_Side_OneShot_Green.webm`,
                        tan: `${path}/Casting/Air/01/Side/OneShot/Casting_Air_01_Side_OneShot_Tan.webm`,
                        white: `${path}/Casting/Air/01/Side/OneShot/Casting_Air_01_Side_OneShot_White.webm`,
                        whiteblue: `${path}/Casting/Air/01/Side/OneShot/Casting_Air_01_Side_OneShot_WhiteBlue.webm`,
                    },
                    loop: {
                        _markers: {
                            loop: { start: 750, end: 1250 },
                            forcedEnd: 1250,    
                        },
                        blue: `${path}/Casting/Air/01/Side/Loop/Casting_Air_01_Side_Loop_Blue.webm`,
                        green: `${path}/Casting/Air/01/Side/Loop/Casting_Air_01_Side_Loop_Green.webm`,
                        tan: `${path}/Casting/Air/01/Side/Loop/Casting_Air_01_Side_Loop_Tan.webm`,
                        white: `${path}/Casting/Air/01/Side/Loop/Casting_Air_01_Side_Loop_White.webm`,
                        whiteblue: `${path}/Casting/Air/01/Side/Loop/Casting_Air_01_Side_Loop_WhiteBlue.webm`,
                    },
                },
            },
            '02': {
                center: {
                    one_shot: {
                        blue: `${path}/Casting/Air/02/Center/OneShot/Casting_Air_02_Center_OneShot_Blue.webm`,
                        green: `${path}/Casting/Air/02/Center/OneShot/Casting_Air_02_Center_OneShot_Green.webm`,
                        tan: `${path}/Casting/Air/02/Center/OneShot/Casting_Air_02_Center_OneShot_Tan.webm`,
                        white: `${path}/Casting/Air/02/Center/OneShot/Casting_Air_02_Center_OneShot_White.webm`,
                        whiteblue: `${path}/Casting/Air/02/Center/OneShot/Casting_Air_02_Center_OneShot_WhiteBlue.webm`,
                    },
                    loop: {
                        _markers: {
                            loop: { start: 750, end: 1250 },
                            forcedEnd: 1250,    
                        },
                        blue: `${path}/Casting/Air/02/Center/Loop/Casting_Air_02_Center_Loop_Blue.webm`,
                        green: `${path}/Casting/Air/02/Center/Loop/Casting_Air_02_Center_Loop_Green.webm`,
                        tan: `${path}/Casting/Air/02/Center/Loop/Casting_Air_02_Center_Loop_Tan.webm`,
                        white: `${path}/Casting/Air/02/Center/Loop/Casting_Air_02_Center_Loop_White.webm`,
                        whiteblue: `${path}/Casting/Air/02/Center/Loop/Casting_Air_02_Center_Loop_WhiteBlue.webm`,
                    },
                },
                side: {
                    one_shot: {
                        blue: `${path}/Casting/Air/02/Side/OneShot/Casting_Air_02_Side_OneShot_Blue.webm`,
                        green: `${path}/Casting/Air/02/Side/OneShot/Casting_Air_02_Side_OneShot_Green.webm`,
                        tan: `${path}/Casting/Air/02/Side/OneShot/Casting_Air_02_Side_OneShot_Tan.webm`,
                        white: `${path}/Casting/Air/02/Side/OneShot/Casting_Air_02_Side_OneShot_White.webm`,
                        whiteblue: `${path}/Casting/Air/02/Side/OneShot/Casting_Air_02_Side_OneShot_WhiteBlue.webm`,
                    },
                    loop: {
                        _markers: {
                            loop: { start: 750, end: 1250 },
                            forcedEnd: 1250,    
                        },
                        blue: `${path}/Casting/Air/02/Side/Loop/Casting_Air_02_Side_Loop_Blue.webm`,
                        green: `${path}/Casting/Air/02/Side/Loop/Casting_Air_02_Side_Loop_Green.webm`,
                        tan: `${path}/Casting/Air/02/Side/Loop/Casting_Air_02_Side_Loop_Tan.webm`,
                        white: `${path}/Casting/Air/02/Side/Loop/Casting_Air_02_Side_Loop_White.webm`,
                        whiteblue: `${path}/Casting/Air/02/Side/Loop/Casting_Air_02_Side_Loop_WhiteBlue.webm`,
                    },
                },
            },
        },
        arcane: {
            '01': {
                center: {
                    one_shot: {
                        blue: `${path}/Casting/Arcane/01/Center/OneShot/Casting_Arcane_01_Center_OneShot_Blue.webm`,
                        green: `${path}/Casting/Arcane/01/Center/OneShot/Casting_Arcane_01_Center_OneShot_Green.webm`,
                        orange: `${path}/Casting/Arcane/01/Center/OneShot/Casting_Arcane_01_Center_OneShot_Orange.webm`,
                        purple: `${path}/Casting/Arcane/01/Center/OneShot/Casting_Arcane_01_Center_OneShot_Purple.webm`,
                        red: `${path}/Casting/Arcane/01/Center/OneShot/Casting_Arcane_01_Center_OneShot_Red.webm`,
                        yellow: `${path}/Casting/Arcane/01/Center/OneShot/Casting_Arcane_01_Center_OneShot_Yellow.webm`,
                        white: `${path}/Casting/Arcane/01/Center/OneShot/Casting_Arcane_01_Center_OneShot_White.webm`,
                    },
                    loop: {
                        _markers: {
                            loop: { start: 1250, end: 1750 },
                            forcedEnd: 1750,    
                        },                        
                        blue: `${path}/Casting/Arcane/01/Center/Loop/Casting_Arcane_01_Center_Loop_Blue.webm`,
                        green: `${path}/Casting/Arcane/01/Center/Loop/Casting_Arcane_01_Center_Loop_Green.webm`,
                        orange: `${path}/Casting/Arcane/01/Center/Loop/Casting_Arcane_01_Center_Loop_Orange.webm`,
                        purple: `${path}/Casting/Arcane/01/Center/Loop/Casting_Arcane_01_Center_Loop_Purple.webm`,
                        red: `${path}/Casting/Arcane/01/Center/Loop/Casting_Arcane_01_Center_Loop_Red.webm`,
                        yellow: `${path}/Casting/Arcane/01/Center/Loop/Casting_Arcane_01_Center_Loop_Yellow.webm`,
                        white: `${path}/Casting/Arcane/01/Center/Loop/Casting_Arcane_01_Center_Loop_White.webm`,                        
                    },
                },
                side: {
                    one_shot: {
                        blue: `${path}/Casting/Arcane/01/Side/OneShot/Casting_Arcane_01_Side_OneShot_Blue.webm`,
                        green: `${path}/Casting/Arcane/01/Side/OneShot/Casting_Arcane_01_Side_OneShot_Green.webm`,
                        orange: `${path}/Casting/Arcane/01/Side/OneShot/Casting_Arcane_01_Side_OneShot_Orange.webm`,
                        purple: `${path}/Casting/Arcane/01/Side/OneShot/Casting_Arcane_01_Side_OneShot_Purple.webm`,
                        red: `${path}/Casting/Arcane/01/Side/OneShot/Casting_Arcane_01_Side_OneShot_Red.webm`,
                        yellow: `${path}/Casting/Arcane/01/Side/OneShot/Casting_Arcane_01_Side_OneShot_Yellow.webm`,
                        white: `${path}/Casting/Arcane/01/Side/OneShot/Casting_Arcane_01_Side_OneShot_White.webm`,
                    },
                    loop: {
                        _markers: {
                            loop: { start: 1250, end: 1750 },
                            forcedEnd: 1750,      
                        },                           
                        blue: `${path}/Casting/Arcane/01/Side/Loop/Casting_Arcane_01_Side_Loop_Blue.webm`,
                        green: `${path}/Casting/Arcane/01/Side/Loop/Casting_Arcane_01_Side_Loop_Green.webm`,
                        orange: `${path}/Casting/Arcane/01/Side/Loop/Casting_Arcane_01_Side_Loop_Orange.webm`,
                        purple: `${path}/Casting/Arcane/01/Side/Loop/Casting_Arcane_01_Side_Loop_Purple.webm`,
                        red: `${path}/Casting/Arcane/01/Side/Loop/Casting_Arcane_01_Side_Loop_Red.webm`,
                        yellow: `${path}/Casting/Arcane/01/Side/Loop/Casting_Arcane_01_Side_Loop_Yellow.webm`,
                        white: `${path}/Casting/Arcane/01/Side/Loop/Casting_Arcane_01_Side_Loop_White.webm`,
                    },
                },
            },
            '02': {
                center: {
                    one_shot: {
                        blue: `${path}/Casting/Arcane/02/Center/OneShot/Casting_Arcane_02_Center_OneShot_Blue.webm`,
                        green: `${path}/Casting/Arcane/02/Center/OneShot/Casting_Arcane_02_Center_OneShot_Green.webm`,
                        orange: `${path}/Casting/Arcane/02/Center/OneShot/Casting_Arcane_02_Center_OneShot_Orange.webm`,
                        purple: `${path}/Casting/Arcane/02/Center/OneShot/Casting_Arcane_02_Center_OneShot_Purple.webm`,
                        red: `${path}/Casting/Arcane/02/Center/OneShot/Casting_Arcane_02_Center_OneShot_Red.webm`,
                        yellow: `${path}/Casting/Arcane/02/Center/OneShot/Casting_Arcane_02_Center_OneShot_Yellow.webm`,
                        white: `${path}/Casting/Arcane/02/Center/OneShot/Casting_Arcane_02_Center_OneShot_White.webm`,
                    },
                    loop: {
                        _markers: {
                            loop: { start: 1250, end: 1750 },
                            forcedEnd: 1750,      
                        },                           
                        blue: `${path}/Casting/Arcane/02/Center/Loop/Casting_Arcane_02_Center_Loop_Blue.webm`,
                        green: `${path}/Casting/Arcane/02/Center/Loop/Casting_Arcane_02_Center_Loop_Green.webm`,
                        orange: `${path}/Casting/Arcane/02/Center/Loop/Casting_Arcane_02_Center_Loop_Orange.webm`,
                        purple: `${path}/Casting/Arcane/02/Center/Loop/Casting_Arcane_02_Center_Loop_Purple.webm`,
                        red: `${path}/Casting/Arcane/02/Center/Loop/Casting_Arcane_02_Center_Loop_Red.webm`,
                        yellow: `${path}/Casting/Arcane/02/Center/Loop/Casting_Arcane_02_Center_Loop_Yellow.webm`,
                        white: `${path}/Casting/Arcane/02/Center/Loop/Casting_Arcane_02_Center_Loop_White.webm`,
                    },
                },
                side: {
                    one_shot: {
                        blue: `${path}/Casting/Arcane/02/Side/OneShot/Casting_Arcane_02_Side_OneShot_Blue.webm`,
                        green: `${path}/Casting/Arcane/02/Side/OneShot/Casting_Arcane_02_Side_OneShot_Green.webm`,
                        orange: `${path}/Casting/Arcane/02/Side/OneShot/Casting_Arcane_02_Side_OneShot_Orange.webm`,
                        purple: `${path}/Casting/Arcane/02/Side/OneShot/Casting_Arcane_02_Side_OneShot_Purple.webm`,
                        red: `${path}/Casting/Arcane/02/Side/OneShot/Casting_Arcane_02_Side_OneShot_Red.webm`,
                        yellow: `${path}/Casting/Arcane/02/Side/OneShot/Casting_Arcane_02_Side_OneShot_Yellow.webm`,
                        white: `${path}/Casting/Arcane/02/Side/OneShot/Casting_Arcane_02_Side_OneShot_White.webm`,
                    },
                    loop: {
                        _markers: {
                            loop: { start: 1250, end: 1750 },
                            forcedEnd: 1750,     
                        },                           
                        blue: `${path}/Casting/Arcane/02/Side/Loop/Casting_Arcane_02_Side_Loop_Blue.webm`,
                        green: `${path}/Casting/Arcane/02/Side/Loop/Casting_Arcane_02_Side_Loop_Green.webm`,
                        orange: `${path}/Casting/Arcane/02/Side/Loop/Casting_Arcane_02_Side_Loop_Orange.webm`,
                        purple: `${path}/Casting/Arcane/02/Side/Loop/Casting_Arcane_02_Side_Loop_Purple.webm`,
                        red: `${path}/Casting/Arcane/02/Side/Loop/Casting_Arcane_02_Side_Loop_Red.webm`,
                        yellow: `${path}/Casting/Arcane/02/Side/Loop/Casting_Arcane_02_Side_Loop_Yellow.webm`,
                        white: `${path}/Casting/Arcane/02/Side/Loop/Casting_Arcane_02_Side_Loop_White.webm`,
                    },
                },
            },            
        },
        divine: {
            '01': {
                center: {
                    one_shot: {
                        blue: `${path}/Casting/Divine/01/Center/OneShot/Casting_Divine_01_Center_OneShot_Blue.webm`,
                        green: `${path}/Casting/Divine/01/Center/OneShot/Casting_Divine_01_Center_OneShot_Green.webm`,
                        orange: `${path}/Casting/Divine/01/Center/OneShot/Casting_Divine_01_Center_OneShot_Orange.webm`,
                        purple: `${path}/Casting/Divine/01/Center/OneShot/Casting_Divine_01_Center_OneShot_Purple.webm`,
                        red: `${path}/Casting/Divine/01/Center/OneShot/Casting_Divine_01_Center_OneShot_Red.webm`,
                        yellow: `${path}/Casting/Divine/01/Center/OneShot/Casting_Divine_01_Center_OneShot_Yellow.webm`,
                        white: `${path}/Casting/Divine/01/Center/OneShot/Casting_Divine_01_Center_OneShot_White.webm`,
                    },
                    loop: {
                        _markers: {
                            loop: { start: 1250, end: 1750 },
                            forcedEnd: 1750,      
                        },                           
                        blue: `${path}/Casting/Divine/01/Center/Loop/Casting_Divine_01_Center_Loop_Blue.webm`,
                        green: `${path}/Casting/Divine/01/Center/Loop/Casting_Divine_01_Center_Loop_Green.webm`,
                        orange: `${path}/Casting/Divine/01/Center/Loop/Casting_Divine_01_Center_Loop_Orange.webm`,
                        purple: `${path}/Casting/Divine/01/Center/Loop/Casting_Divine_01_Center_Loop_Purple.webm`,
                        red: `${path}/Casting/Divine/01/Center/Loop/Casting_Divine_01_Center_Loop_Red.webm`,
                        yellow: `${path}/Casting/Divine/01/Center/Loop/Casting_Divine_01_Center_Loop_Yellow.webm`,
                        white: `${path}/Casting/Divine/01/Center/Loop/Casting_Divine_01_Center_Loop_White.webm`,
                    },
                },
                side: {
                    one_shot: {
                        blue: `${path}/Casting/Divine/01/Side/OneShot/Casting_Divine_01_Side_OneShot_Blue.webm`,
                        green: `${path}/Casting/Divine/01/Side/OneShot/Casting_Divine_01_Side_OneShot_Green.webm`,
                        orange: `${path}/Casting/Divine/01/Side/OneShot/Casting_Divine_01_Side_OneShot_Orange.webm`,
                        purple: `${path}/Casting/Divine/01/Side/OneShot/Casting_Divine_01_Side_OneShot_Purple.webm`,
                        red: `${path}/Casting/Divine/01/Side/OneShot/Casting_Divine_01_Side_OneShot_Red.webm`,
                        yellow: `${path}/Casting/Divine/01/Side/OneShot/Casting_Divine_01_Side_OneShot_Yellow.webm`,
                        white: `${path}/Casting/Divine/01/Side/OneShot/Casting_Divine_01_Side_OneShot_White.webm`,
                    },
                    loop: {
                        _markers: {
                            loop: { start: 1250, end: 1750 },
                            forcedEnd: 1750,      
                        },                           
                        blue: `${path}/Casting/Divine/01/Side/Loop/Casting_Divine_01_Side_Loop_Blue.webm`,
                        green: `${path}/Casting/Divine/01/Side/Loop/Casting_Divine_01_Side_Loop_Green.webm`,
                        orange: `${path}/Casting/Divine/01/Side/Loop/Casting_Divine_01_Side_Loop_Orange.webm`,
                        purple: `${path}/Casting/Divine/01/Side/Loop/Casting_Divine_01_Side_Loop_Purple.webm`,
                        red: `${path}/Casting/Divine/01/Side/Loop/Casting_Divine_01_Side_Loop_Red.webm`,
                        yellow: `${path}/Casting/Divine/01/Side/Loop/Casting_Divine_01_Side_Loop_Yellow.webm`,
                        white: `${path}/Casting/Divine/01/Side/Loop/Casting_Divine_01_Side_Loop_White.webm`,
                    },
                },
            },
            '02': {
                center: {
                    one_shot: {
                        blue: `${path}/Casting/Divine/02/Center/OneShot/Casting_Divine_02_Center_OneShot_Blue.webm`,
                        green: `${path}/Casting/Divine/02/Center/OneShot/Casting_Divine_02_Center_OneShot_Green.webm`,
                        orange: `${path}/Casting/Divine/02/Center/OneShot/Casting_Divine_02_Center_OneShot_Orange.webm`,
                        purple: `${path}/Casting/Divine/02/Center/OneShot/Casting_Divine_02_Center_OneShot_Purple.webm`,
                        red: `${path}/Casting/Divine/02/Center/OneShot/Casting_Divine_02_Center_OneShot_Red.webm`,
                        yellow: `${path}/Casting/Divine/02/Center/OneShot/Casting_Divine_02_Center_OneShot_Yellow.webm`,
                        white: `${path}/Casting/Divine/02/Center/OneShot/Casting_Divine_02_Center_OneShot_White.webm`,
                    },
                    loop: {
                        _markers: {
                            loop: { start: 1250, end: 1750 },
                            forcedEnd: 1750,      
                        },   
                        blue: `${path}/Casting/Divine/02/Center/Loop/Casting_Divine_02_Center_Loop_Blue.webm`,
                        green: `${path}/Casting/Divine/02/Center/Loop/Casting_Divine_02_Center_Loop_Green.webm`,
                        orange: `${path}/Casting/Divine/02/Center/Loop/Casting_Divine_02_Center_Loop_Orange.webm`,
                        purple: `${path}/Casting/Divine/02/Center/Loop/Casting_Divine_02_Center_Loop_Purple.webm`,
                        red: `${path}/Casting/Divine/02/Center/Loop/Casting_Divine_02_Center_Loop_Red.webm`,
                        yellow: `${path}/Casting/Divine/02/Center/Loop/Casting_Divine_02_Center_Loop_Yellow.webm`,
                        white: `${path}/Casting/Divine/02/Center/Loop/Casting_Divine_02_Center_Loop_White.webm`,
                    },
                },
                side: {
                    one_shot: {
                        blue: `${path}/Casting/Divine/02/Side/OneShot/Casting_Divine_02_Side_OneShot_Blue.webm`,
                        green: `${path}/Casting/Divine/02/Side/OneShot/Casting_Divine_02_Side_OneShot_Green.webm`,
                        orange: `${path}/Casting/Divine/02/Side/OneShot/Casting_Divine_02_Side_OneShot_Orange.webm`,
                        purple: `${path}/Casting/Divine/02/Side/OneShot/Casting_Divine_02_Side_OneShot_Purple.webm`,
                        red: `${path}/Casting/Divine/02/Side/OneShot/Casting_Divine_02_Side_OneShot_Red.webm`,
                        yellow: `${path}/Casting/Divine/02/Side/OneShot/Casting_Divine_02_Side_OneShot_Yellow.webm`,
                        white: `${path}/Casting/Divine/02/Side/OneShot/Casting_Divine_02_Side_OneShot_White.webm`,
                    },
                    loop: {
                        _markers: {
                            loop: { start: 1250, end: 1750 },
                            forcedEnd: 1750,      
                        },                           
                        blue: `${path}/Casting/Divine/02/Side/Loop/Casting_Divine_02_Side_Loop_Blue.webm`,
                        green: `${path}/Casting/Divine/02/Side/Loop/Casting_Divine_02_Side_Loop_Green.webm`,
                        orange: `${path}/Casting/Divine/02/Side/Loop/Casting_Divine_02_Side_Loop_Orange.webm`,
                        purple: `${path}/Casting/Divine/02/Side/Loop/Casting_Divine_02_Side_Loop_Purple.webm`,
                        red: `${path}/Casting/Divine/02/Side/Loop/Casting_Divine_02_Side_Loop_Red.webm`,
                        yellow: `${path}/Casting/Divine/02/Side/Loop/Casting_Divine_02_Side_Loop_Yellow.webm`,
                        white: `${path}/Casting/Divine/02/Side/Loop/Casting_Divine_02_Side_Loop_White.webm`,
                    },
                },
            },            
        },
        nature: {
            '01': {
                center: {
                    one_shot: {
                        green: `${path}/Casting/Nature/01/Center/OneShot/Casting_Nature_01_Center_OneShot_Green.webm`,
                        orange: `${path}/Casting/Nature/01/Center/OneShot/Casting_Nature_01_Center_OneShot_Orange.webm`,
                        yellow: `${path}/Casting/Nature/01/Center/OneShot/Casting_Nature_01_Center_OneShot_Yellow.webm`,
                        white: `${path}/Casting/Nature/01/Center/OneShot/Casting_Nature_01_Center_OneShot_White.webm`,
                    },
                    loop: {
                        _markers: {
                            loop: { start: 1250, end: 2250 }, 
                            forcedEnd: 2250,     
                        },                           
                        green: `${path}/Casting/Nature/01/Center/Loop/Casting_Nature_01_Center_Loop_Green.webm`,
                        orange: `${path}/Casting/Nature/01/Center/Loop/Casting_Nature_01_Center_Loop_Orange.webm`,
                        yellow: `${path}/Casting/Nature/01/Center/Loop/Casting_Nature_01_Center_Loop_Yellow.webm`,
                        white: `${path}/Casting/Nature/01/Center/Loop/Casting_Nature_01_Center_Loop_White.webm`,
                    },
                },
                side: {
                    one_shot: {
                        green: `${path}/Casting/Nature/01/Side/OneShot/Casting_Nature_01_Side_OneShot_Green.webm`,
                        orange: `${path}/Casting/Nature/01/Side/OneShot/Casting_Nature_01_Side_OneShot_Orange.webm`,
                        yellow: `${path}/Casting/Nature/01/Side/OneShot/Casting_Nature_01_Side_OneShot_Yellow.webm`,
                        white: `${path}/Casting/Nature/01/Side/OneShot/Casting_Nature_01_Side_OneShot_White.webm`,
                    },
                    loop: {
                        _markers: {
                            loop: { start: 1250, end: 2250 },
                            forcedEnd: 2250,    
                        },                              
                        green: `${path}/Casting/Nature/01/Side/Loop/Casting_Nature_01_Side_Loop_Green.webm`,
                        orange: `${path}/Casting/Nature/01/Side/Loop/Casting_Nature_01_Side_Loop_Orange.webm`,
                        yellow: `${path}/Casting/Nature/01/Side/Loop/Casting_Nature_01_Side_Loop_Yellow.webm`,
                        white: `${path}/Casting/Nature/01/Side/Loop/Casting_Nature_01_Side_Loop_White.webm`,
                    },
                },
            },
            '02': {
                center: {
                    one_shot: {
                        green: `${path}/Casting/Nature/02/Center/OneShot/Casting_Nature_02_Center_OneShot_Green.webm`,
                        orange: `${path}/Casting/Nature/02/Center/OneShot/Casting_Nature_02_Center_OneShot_Orange.webm`,
                        yellow: `${path}/Casting/Nature/02/Center/OneShot/Casting_Nature_02_Center_OneShot_Yellow.webm`,
                        white: `${path}/Casting/Nature/02/Center/OneShot/Casting_Nature_02_Center_OneShot_White.webm`,
                    },
                    loop: {
                        _markers: {
                            loop: { start: 750, end: 2250 }    
                        },                              
                        green: `${path}/Casting/Nature/02/Center/Loop/Casting_Nature_02_Center_Loop_Green.webm`,
                        orange: `${path}/Casting/Nature/02/Center/Loop/Casting_Nature_02_Center_Loop_Orange.webm`,
                        yellow: `${path}/Casting/Nature/02/Center/Loop/Casting_Nature_02_Center_Loop_Yellow.webm`,
                        white: `${path}/Casting/Nature/02/Center/Loop/Casting_Nature_02_Center_Loop_White.webm`,
                    },
                },
                side: {
                    one_shot: {
                        green: `${path}/Casting/Nature/02/Side/OneShot/Casting_Nature_02_Side_OneShot_Green.webm`,
                        orange: `${path}/Casting/Nature/02/Side/OneShot/Casting_Nature_02_Side_OneShot_Orange.webm`,
                        yellow: `${path}/Casting/Nature/02/Side/OneShot/Casting_Nature_02_Side_OneShot_Yellow.webm`,
                        white: `${path}/Casting/Nature/02/Side/OneShot/Casting_Nature_02_Side_OneShot_White.webm`,
                    },
                    loop: {
                        _markers: {
                            loop: { start: 750, end: 2250 }    
                        },                           
                        green: `${path}/Casting/Nature/02/Side/Loop/Casting_Nature_02_Side_Loop_Green.webm`,
                        orange: `${path}/Casting/Nature/02/Side/Loop/Casting_Nature_02_Side_Loop_Orange.webm`,
                        yellow: `${path}/Casting/Nature/02/Side/Loop/Casting_Nature_02_Side_Loop_Yellow.webm`,
                        white: `${path}/Casting/Nature/02/Side/Loop/Casting_Nature_02_Side_Loop_White.webm`,
                    },
                },
            },            
        },
        physical: {
            '01': {
                center: {
                    one_shot: {
                        blue: `${path}/Casting/Physical/01/Center/OneShot/Casting_Physical_01_Center_OneShot_Blue.webm`,
                        green: `${path}/Casting/Physical/01/Center/OneShot/Casting_Physical_01_Center_OneShot_Green.webm`,
                        orange: `${path}/Casting/Physical/01/Center/OneShot/Casting_Physical_01_Center_OneShot_Orange.webm`,
                        purple: `${path}/Casting/Physical/01/Center/OneShot/Casting_Physical_01_Center_OneShot_Purple.webm`,
                        red: `${path}/Casting/Physical/01/Center/OneShot/Casting_Physical_01_Center_OneShot_Red.webm`,
                        yellow: `${path}/Casting/Physical/01/Center/OneShot/Casting_Physical_01_Center_OneShot_Yellow.webm`,
                        white: `${path}/Casting/Physical/01/Center/OneShot/Casting_Physical_01_Center_OneShot_White.webm`,
                    },
                    loop: {
                        _markers: {
                            loop: { start: 1250, end: 1750 },
                            forcedEnd: 1750,    
                        },                           
                        blue: `${path}/Casting/Physical/01/Center/Loop/Casting_Physical_01_Center_Loop_Blue.webm`,
                        green: `${path}/Casting/Physical/01/Center/Loop/Casting_Physical_01_Center_Loop_Green.webm`,
                        orange: `${path}/Casting/Physical/01/Center/Loop/Casting_Physical_01_Center_Loop_Orange.webm`,
                        purple: `${path}/Casting/Physical/01/Center/Loop/Casting_Physical_01_Center_Loop_Purple.webm`,
                        red: `${path}/Casting/Physical/01/Center/Loop/Casting_Physical_01_Center_Loop_Red.webm`,
                        yellow: `${path}/Casting/Physical/01/Center/Loop/Casting_Physical_01_Center_Loop_Yellow.webm`,
                        white: `${path}/Casting/Physical/01/Center/Loop/Casting_Physical_01_Center_Loop_White.webm`,
                    },
                },
                side: {
                    one_shot: {
                        blue: `${path}/Casting/Physical/01/Side/OneShot/Casting_Physical_01_Side_OneShot_Blue.webm`,
                        green: `${path}/Casting/Physical/01/Side/OneShot/Casting_Physical_01_Side_OneShot_Green.webm`,
                        orange: `${path}/Casting/Physical/01/Side/OneShot/Casting_Physical_01_Side_OneShot_Orange.webm`,
                        purple: `${path}/Casting/Physical/01/Side/OneShot/Casting_Physical_01_Side_OneShot_Purple.webm`,
                        red: `${path}/Casting/Physical/01/Side/OneShot/Casting_Physical_01_Side_OneShot_Red.webm`,
                        yellow: `${path}/Casting/Physical/01/Side/OneShot/Casting_Physical_01_Side_OneShot_Yellow.webm`,
                        white: `${path}/Casting/Physical/01/Side/OneShot/Casting_Physical_01_Side_OneShot_White.webm`,
                    },
                    loop: {
                        _markers: {
                            loop: { start: 1250, end: 1750 },
                            forcedEnd: 1750,    
                        },                               
                        blue: `${path}/Casting/Physical/01/Side/Loop/Casting_Physical_01_Side_Loop_Blue.webm`,
                        green: `${path}/Casting/Physical/01/Side/Loop/Casting_Physical_01_Side_Loop_Green.webm`,
                        orange: `${path}/Casting/Physical/01/Side/Loop/Casting_Physical_01_Side_Loop_Orange.webm`,
                        purple: `${path}/Casting/Physical/01/Side/Loop/Casting_Physical_01_Side_Loop_Purple.webm`,
                        red: `${path}/Casting/Physical/01/Side/Loop/Casting_Physical_01_Side_Loop_Red.webm`,
                        yellow: `${path}/Casting/Physical/01/Side/Loop/Casting_Physical_01_Side_Loop_Yellow.webm`,
                        white: `${path}/Casting/Physical/01/Side/Loop/Casting_Physical_01_Side_Loop_White.webm`,
                    },
                },
            },
            '02': {
                center: {
                    one_shot: {
                        blue: `${path}/Casting/Physical/02/Center/OneShot/Casting_Physical_02_Center_OneShot_Blue.webm`,
                        green: `${path}/Casting/Physical/02/Center/OneShot/Casting_Physical_02_Center_OneShot_Green.webm`,
                        orange: `${path}/Casting/Physical/02/Center/OneShot/Casting_Physical_02_Center_OneShot_Orange.webm`,
                        purple: `${path}/Casting/Physical/02/Center/OneShot/Casting_Physical_02_Center_OneShot_Purple.webm`,
                        red: `${path}/Casting/Physical/02/Center/OneShot/Casting_Physical_02_Center_OneShot_Red.webm`,
                        yellow: `${path}/Casting/Physical/02/Center/OneShot/Casting_Physical_02_Center_OneShot_Yellow.webm`,
                        white: `${path}/Casting/Physical/02/Center/OneShot/Casting_Physical_02_Center_OneShot_White.webm`,
                    },
                    loop: {
                        _markers: {
                            loop: { start: 0, end: 250 },
                            forcedEnd: 250,    
                        },                               
                        blue: `${path}/Casting/Physical/02/Center/Loop/Casting_Physical_02_Center_Loop_Blue.webm`,
                        green: `${path}/Casting/Physical/02/Center/Loop/Casting_Physical_02_Center_Loop_Green.webm`,
                        orange: `${path}/Casting/Physical/02/Center/Loop/Casting_Physical_02_Center_Loop_Orange.webm`,
                        purple: `${path}/Casting/Physical/02/Center/Loop/Casting_Physical_02_Center_Loop_Purple.webm`,
                        red: `${path}/Casting/Physical/02/Center/Loop/Casting_Physical_02_Center_Loop_Red.webm`,
                        yellow: `${path}/Casting/Physical/02/Center/Loop/Casting_Physical_02_Center_Loop_Yellow.webm`,
                        white: `${path}/Casting/Physical/02/Center/Loop/Casting_Physical_02_Center_Loop_White.webm`,
                    },
                },
                side: {
                    one_shot: {
                        blue: `${path}/Casting/Physical/02/Side/OneShot/Casting_Physical_02_Side_OneShot_Blue.webm`,
                        green: `${path}/Casting/Physical/02/Side/OneShot/Casting_Physical_02_Side_OneShot_Green.webm`,
                        orange: `${path}/Casting/Physical/02/Side/OneShot/Casting_Physical_02_Side_OneShot_Orange.webm`,
                        purple: `${path}/Casting/Physical/02/Side/OneShot/Casting_Physical_02_Side_OneShot_Purple.webm`,
                        red: `${path}/Casting/Physical/02/Side/OneShot/Casting_Physical_02_Side_OneShot_Red.webm`,
                        yellow: `${path}/Casting/Physical/02/Side/OneShot/Casting_Physical_02_Side_OneShot_Yellow.webm`,
                        white: `${path}/Casting/Physical/02/Side/OneShot/Casting_Physical_02_Side_OneShot_White.webm`,
                    },
                    loop: {
                        _markers: {
                            loop: { start: 0, end: 250 },
                            forcedEnd: 250,    
                        },                            
                        blue: `${path}/Casting/Physical/02/Side/Loop/Casting_Physical_02_Side_Loop_Blue.webm`,
                        green: `${path}/Casting/Physical/02/Side/Loop/Casting_Physical_02_Side_Loop_Green.webm`,
                        orange: `${path}/Casting/Physical/02/Side/Loop/Casting_Physical_02_Side_Loop_Orange.webm`,
                        purple: `${path}/Casting/Physical/02/Side/Loop/Casting_Physical_02_Side_Loop_Purple.webm`,
                        red: `${path}/Casting/Physical/02/Side/Loop/Casting_Physical_02_Side_Loop_Red.webm`,
                        yellow: `${path}/Casting/Physical/02/Side/Loop/Casting_Physical_02_Side_Loop_Yellow.webm`,
                        white: `${path}/Casting/Physical/02/Side/Loop/Casting_Physical_02_Side_Loop_White.webm`,
                    },
                },
            },
            '03': {
                center: {
                    one_shot: {
                        blue: `${path}/Casting/Physical/03/Center/OneShot/Casting_Physical_03_Center_OneShot_Blue.webm`,
                        green: `${path}/Casting/Physical/03/Center/OneShot/Casting_Physical_03_Center_OneShot_Green.webm`,
                        orange: `${path}/Casting/Physical/03/Center/OneShot/Casting_Physical_03_Center_OneShot_Orange.webm`,
                        purple: `${path}/Casting/Physical/03/Center/OneShot/Casting_Physical_03_Center_OneShot_Purple.webm`,
                        red: `${path}/Casting/Physical/03/Center/OneShot/Casting_Physical_03_Center_OneShot_Red.webm`,
                        yellow: `${path}/Casting/Physical/03/Center/OneShot/Casting_Physical_03_Center_OneShot_Yellow.webm`,
                        white: `${path}/Casting/Physical/03/Center/OneShot/Casting_Physical_03_Center_OneShot_White.webm`,
                    },
                    loop: {
                        _markers: {
                            loop: { start: 1000, end: 1500 } ,
                            forcedEnd: 1500,   
                        },                            
                        blue: `${path}/Casting/Physical/03/Center/Loop/Casting_Physical_03_Center_Loop_Blue.webm`,
                        green: `${path}/Casting/Physical/03/Center/Loop/Casting_Physical_03_Center_Loop_Green.webm`,
                        orange: `${path}/Casting/Physical/03/Center/Loop/Casting_Physical_03_Center_Loop_Orange.webm`,
                        purple: `${path}/Casting/Physical/03/Center/Loop/Casting_Physical_03_Center_Loop_Purple.webm`,
                        red: `${path}/Casting/Physical/03/Center/Loop/Casting_Physical_03_Center_Loop_Red.webm`,
                        yellow: `${path}/Casting/Physical/03/Center/Loop/Casting_Physical_03_Center_Loop_Yellow.webm`,
                        white: `${path}/Casting/Physical/03/Center/Loop/Casting_Physical_03_Center_Loop_White.webm`,
                    },
                },
                side: {
                    one_shot: {
                        blue: `${path}/Casting/Physical/03/Side/OneShot/Casting_Physical_03_Side_OneShot_Blue.webm`,
                        green: `${path}/Casting/Physical/03/Side/OneShot/Casting_Physical_03_Side_OneShot_Green.webm`,
                        orange: `${path}/Casting/Physical/03/Side/OneShot/Casting_Physical_03_Side_OneShot_Orange.webm`,
                        purple: `${path}/Casting/Physical/03/Side/OneShot/Casting_Physical_03_Side_OneShot_Purple.webm`,
                        red: `${path}/Casting/Physical/03/Side/OneShot/Casting_Physical_03_Side_OneShot_Red.webm`,
                        yellow: `${path}/Casting/Physical/03/Side/OneShot/Casting_Physical_03_Side_OneShot_Yellow.webm`,
                        white: `${path}/Casting/Physical/03/Side/OneShot/Casting_Physical_03_Side_OneShot_White.webm`,
                    },
                    loop: {
                        _markers: {
                            loop: { start: 1000, end: 1500 },
                            forcedEnd: 1500,    
                        },                                  
                        blue: `${path}/Casting/Physical/03/Side/Loop/Casting_Physical_03_Side_Loop_Blue.webm`,
                        green: `${path}/Casting/Physical/03/Side/Loop/Casting_Physical_03_Side_Loop_Green.webm`,
                        orange: `${path}/Casting/Physical/03/Side/Loop/Casting_Physical_03_Side_Loop_Orange.webm`,
                        purple: `${path}/Casting/Physical/03/Side/Loop/Casting_Physical_03_Side_Loop_Purple.webm`,
                        red: `${path}/Casting/Physical/03/Side/Loop/Casting_Physical_03_Side_Loop_Red.webm`,
                        yellow: `${path}/Casting/Physical/03/Side/Loop/Casting_Physical_03_Side_Loop_Yellow.webm`,
                        white: `${path}/Casting/Physical/03/Side/Loop/Casting_Physical_03_Side_Loop_White.webm`,
                    },
                },
            },                                          
        }
    };
    //--------------------
    //CROSSHAIR
    //--------------------
    database.crosshair = {
        circle: {
            fantasy_01:{
                red: {
                    full:{
                        'radius_10ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_Red_10ft.webm`,
                        'radius_20ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_Red_20ft.webm`,
                        'radius_30ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_Red_30ft.webm`,
                        'radius_60ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_Red_60ft.webm`,
                    },
                    no_base:{
                        'radius_10ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_Red_NoBase_10ft.webm`,
                        'radius_20ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_Red_NoBase_20ft.webm`,
                        'radius_30ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_Red_NoBase_30ft.webm`,
                        'radius_60ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_Red_NoBase_60ft.webm`,
                    },
                },
                teal: {
                    full:{
                        'radius_10ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_Teal_10ft.webm`,
                        'radius_20ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_Teal_20ft.webm`,
                        'radius_30ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_Teal_30ft.webm`,
                        'radius_60ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_Teal_60ft.webm`,
                    },
                    no_base:{
                        'radius_10ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_Teal_NoBase_10ft.webm`,
                        'radius_20ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_Teal_NoBase_20ft.webm`,
                        'radius_30ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_Teal_NoBase_30ft.webm`,
                        'radius_60ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_Teal_NoBase_60ft.webm`,
                    },
                },
                white:{
                    full:{
                        'radius_10ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_White_10ft.webm`,
                        'radius_20ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_White_20ft.webm`,
                        'radius_30ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_White_30ft.webm`,
                        'radius_60ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_White_60ft.webm`,
                    },
                    no_base:{
                        'radius_10ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_White_NoBase_10ft.webm`,
                        'radius_20ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_White_NoBase_20ft.webm`,
                        'radius_30ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_White_NoBase_30ft.webm`,
                        'radius_60ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_White_NoBase_60ft.webm`,
                    },
                },
                yellow:{
                    full:{
                        'radius_10ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_Yellow_10ft.webm`,
                        'radius_20ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_Yellow_20ft.webm`,
                        'radius_30ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_Yellow_30ft.webm`,
                        'radius_60ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_Yellow_60ft.webm`,
                    },
                    no_base:{
                        'radius_10ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_Yellow_NoBase_10ft.webm`,
                        'radius_20ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_Yellow_NoBase_20ft.webm`,
                        'radius_30ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_Yellow_NoBase_30ft.webm`,
                        'radius_60ft': `${path}/Crosshair/Circle/Fantasy_01/Crosshair_Circle_Fantasy_01_Yellow_NoBase_60ft.webm`,
                    },
                },
            },
            generic_01:{
                red: {
                    full:{
                        'radius_10ft': `${path}/Crosshair/Circle/Generic_01/Crosshair_Circle_Generic_01_Red_10ft.webm`,
                        'radius_20ft': `${path}/Crosshair/Circle/Generic_01/Crosshair_Circle_Generic_01_Red_20ft.webm`,
                        'radius_30ft': `${path}/Crosshair/Circle/Generic_01/Crosshair_Circle_Generic_01_Red_30ft.webm`,
                        'radius_60ft': `${path}/Crosshair/Circle/Generic_01/Crosshair_Circle_Generic_01_Red_60ft.webm`,
                    },
                    no_base:{
                        'radius_10ft': `${path}/Crosshair/Circle/Generic_01/Crosshair_Circle_Generic_01_Red_NoBase_10ft.webm`,
                        'radius_20ft': `${path}/Crosshair/Circle/Generic_01/Crosshair_Circle_Generic_01_Red_NoBase_20ft.webm`,
                        'radius_30ft': `${path}/Crosshair/Circle/Generic_01/Crosshair_Circle_Generic_01_Red_NoBase_30ft.webm`,
                        'radius_60ft': `${path}/Crosshair/Circle/Generic_01/Crosshair_Circle_Generic_01_Red_NoBase_60ft.webm`,
                    },
                },
                teal: {
                    full:{
                        'radius_10ft': `${path}/Crosshair/Circle/Generic_01/Crosshair_Circle_Generic_01_Teal_10ft.webm`,
                        'radius_20ft': `${path}/Crosshair/Circle/Generic_01/Crosshair_Circle_Generic_01_Teal_20ft.webm`,
                        'radius_30ft': `${path}/Crosshair/Circle/Generic_01/Crosshair_Circle_Generic_01_Teal_30ft.webm`,
                        'radius_60ft': `${path}/Crosshair/Circle/Generic_01/Crosshair_Circle_Generic_01_Teal_60ft.webm`,
                    },
                    no_base:{
                        'radius_10ft': `${path}/Crosshair/Circle/Generic_01/Crosshair_Circle_Generic_01_Teal_NoBase_10ft.webm`,
                        'radius_20ft': `${path}/Crosshair/Circle/Generic_01/Crosshair_Circle_Generic_01_Teal_NoBase_20ft.webm`,
                        'radius_30ft': `${path}/Crosshair/Circle/Generic_01/Crosshair_Circle_Generic_01_Teal_NoBase_30ft.webm`,
                        'radius_60ft': `${path}/Crosshair/Circle/Generic_01/Crosshair_Circle_Generic_01_Teal_NoBase_60ft.webm`,
                    },
                },
                white:{
                    full:{
                        'radius_10ft': `${path}/Crosshair/Circle/Generic_01/Crosshair_Circle_Generic_01_White_10ft.webm`,
                        'radius_20ft': `${path}/Crosshair/Circle/Generic_01/Crosshair_Circle_Generic_01_White_20ft.webm`,
                        'radius_30ft': `${path}/Crosshair/Circle/Generic_01/Crosshair_Circle_Generic_01_White_30ft.webm`,
                        'radius_60ft': `${path}/Crosshair/Circle/Generic_01/Crosshair_Circle_Generic_01_White_60ft.webm`,
                    },
                    no_base:{
                        'radius_10ft': `${path}/Crosshair/Circle/Generic_01/Crosshair_Circle_Generic_01_White_NoBase_10ft.webm`,
                        'radius_20ft': `${path}/Crosshair/Circle/Generic_01/Crosshair_Circle_Generic_01_White_NoBase_20ft.webm`,
                        'radius_30ft': `${path}/Crosshair/Circle/Generic_01/Crosshair_Circle_Generic_01_White_NoBase_30ft.webm`,
                        'radius_60ft': `${path}/Crosshair/Circle/Generic_01/Crosshair_Circle_Generic_01_White_NoBase_60ft.webm`,
                    },
                },
                yellow:{
                    full:{
                        'radius_10ft': `${path}/Crosshair/Circle/Generic_01/Crosshair_Circle_Generic_01_Yellow_10ft.webm`,
                        'radius_20ft': `${path}/Crosshair/Circle/Generic_01/Crosshair_Circle_Generic_01_Yellow_20ft.webm`,
                        'radius_30ft': `${path}/Crosshair/Circle/Generic_01/Crosshair_Circle_Generic_01_Yellow_30ft.webm`,
                        'radius_60ft': `${path}/Crosshair/Circle/Generic_01/Crosshair_Circle_Generic_01_Yellow_60ft.webm`,
                    },
                    no_base:{
                        'radius_10ft': `${path}/Crosshair/Circle/Generic_01/Crosshair_Circle_Generic_01_Yellow_NoBase_10ft.webm`,
                        'radius_20ft': `${path}/Crosshair/Circle/Generic_01/Crosshair_Circle_Generic_01_Yellow_NoBase_20ft.webm`,
                        'radius_30ft': `${path}/Crosshair/Circle/Generic_01/Crosshair_Circle_Generic_01_Yellow_NoBase_30ft.webm`,
                        'radius_60ft': `${path}/Crosshair/Circle/Generic_01/Crosshair_Circle_Generic_01_Yellow_NoBase_60ft.webm`,
                    },
                },
            },            
        },
        cone:{
            thin:{
                fantasy_01:{
                    red:{
                        full:{
                            '15ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_Red_15ft.webm`,
                            '30ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_Red_30ft.webm`,
                            '60ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_Red_60ft.webm`,
                            '90ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_Red_90ft.webm`,
                        },
                        no_base:{
                            '15ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_Red_NoBase_15ft.webm`,
                            '30ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_Red_NoBase_30ft.webm`,
                            '60ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_Red_NoBase_60ft.webm`,
                            '90ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_Red_NoBase_90ft.webm`,
                        },
                    },
                    teal:{
                        full:{
                            '15ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_Teal_15ft.webm`,
                            '30ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_Teal_30ft.webm`,
                            '60ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_Teal_60ft.webm`,
                            '90ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_Teal_90ft.webm`,
                        },
                        no_base:{
                            '15ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_Teal_NoBase_15ft.webm`,
                            '30ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_Teal_NoBase_30ft.webm`,
                            '60ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_Teal_NoBase_60ft.webm`,
                            '90ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_Teal_NoBase_90ft.webm`,
                        },
                    },
                    white:{
                        full:{
                            '15ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_White_15ft.webm`,
                            '30ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_White_30ft.webm`,
                            '60ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_White_60ft.webm`,
                            '90ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_White_90ft.webm`,
                        },
                        no_base:{
                            '15ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_White_NoBase_15ft.webm`,
                            '30ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_White_NoBase_30ft.webm`,
                            '60ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_White_NoBase_60ft.webm`,
                            '90ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_White_NoBase_90ft.webm`,
                        },
                    },
                    yellow:{
                        full:{
                            '15ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_Yellow_15ft.webm`,
                            '30ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_Yellow_30ft.webm`,
                            '60ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_Yellow_60ft.webm`,
                            '90ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_Yellow_90ft.webm`,
                        },
                        no_base:{
                            '15ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_Yellow_NoBase_15ft.webm`,
                            '30ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_Yellow_NoBase_30ft.webm`,
                            '60ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_Yellow_NoBase_60ft.webm`,
                            '90ft': `${path}/Crosshair/Cone/Thin/Fantasy_01/Crosshair_Cone_Thin_Fantasy_01_Yellow_NoBase_90ft.webm`,
                        },
                    },
                },
            },
            wide:{
                fantasy_01:{
                    red:{
                        full:{
                            '15ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_Red_15ft.webm`,
                            '30ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_Red_30ft.webm`,
                            '60ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_Red_60ft.webm`,
                            '90ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_Red_90ft.webm`,
                        },
                        no_base:{
                            '15ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_Red_NoBase_15ft.webm`,
                            '30ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_Red_NoBase_30ft.webm`,
                            '60ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_Red_NoBase_60ft.webm`,
                            '90ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_Red_NoBase_90ft.webm`,
                        },
                    },
                    teal:{
                        full:{
                            '15ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_Teal_15ft.webm`,
                            '30ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_Teal_30ft.webm`,
                            '60ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_Teal_60ft.webm`,
                            '90ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_Teal_90ft.webm`,
                        },
                        no_base:{
                            '15ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_Teal_NoBase_15ft.webm`,
                            '30ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_Teal_NoBase_30ft.webm`,
                            '60ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_Teal_NoBase_60ft.webm`,
                            '90ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_Teal_NoBase_90ft.webm`,
                        },
                    },
                    white:{
                        full:{
                            '15ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_White_15ft.webm`,
                            '30ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_White_30ft.webm`,
                            '60ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_White_60ft.webm`,
                            '90ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_White_90ft.webm`,
                        },
                        no_base:{
                            '15ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_White_NoBase_15ft.webm`,
                            '30ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_White_NoBase_30ft.webm`,
                            '60ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_White_NoBase_60ft.webm`,
                            '90ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_White_NoBase_90ft.webm`,
                        },
                    },
                    yellow:{
                        full:{
                            '15ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_Yellow_15ft.webm`,
                            '30ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_Yellow_30ft.webm`,
                            '60ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_Yellow_60ft.webm`,
                            '90ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_Yellow_90ft.webm`,
                        },
                        no_base:{
                            '15ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_Yellow_NoBase_15ft.webm`,
                            '30ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_Yellow_NoBase_30ft.webm`,
                            '60ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_Yellow_NoBase_60ft.webm`,
                            '90ft': `${path}/Crosshair/Cone/Wide/Fantasy_01/Crosshair_Cone_Wide_Fantasy_01_Yellow_NoBase_90ft.webm`,
                        },
                    },
                },
            },
        },
        line:{
            generic_01:{
                red:{
                    '05ft': `${path}/Crosshair/Line/Generic_01/Crosshair_Line_Generic_01_Red_05ft.webm`,
                    '15ft': `${path}/Crosshair/Line/Generic_01/Crosshair_Line_Generic_01_Red_15ft.webm`,
                    '30ft': `${path}/Crosshair/Line/Generic_01/Crosshair_Line_Generic_01_Red_30ft.webm`,
                    '60ft': `${path}/Crosshair/Line/Generic_01/Crosshair_Line_Generic_01_Red_60ft.webm`,
                    '90ft': `${path}/Crosshair/Line/Generic_01/Crosshair_Line_Generic_01_Red_90ft.webm`,
                },
                teal:{
                    '05ft': `${path}/Crosshair/Line/Generic_01/Crosshair_Line_Generic_01_Teal_05ft.webm`,
                    '15ft': `${path}/Crosshair/Line/Generic_01/Crosshair_Line_Generic_01_Teal_15ft.webm`,
                    '30ft': `${path}/Crosshair/Line/Generic_01/Crosshair_Line_Generic_01_Teal_30ft.webm`,
                    '60ft': `${path}/Crosshair/Line/Generic_01/Crosshair_Line_Generic_01_Teal_60ft.webm`,
                    '90ft': `${path}/Crosshair/Line/Generic_01/Crosshair_Line_Generic_01_Teal_90ft.webm`,
                },
                white:{
                    '05ft': `${path}/Crosshair/Line/Generic_01/Crosshair_Line_Generic_01_White_05ft.webm`,
                    '15ft': `${path}/Crosshair/Line/Generic_01/Crosshair_Line_Generic_01_White_15ft.webm`,
                    '30ft': `${path}/Crosshair/Line/Generic_01/Crosshair_Line_Generic_01_White_30ft.webm`,
                    '60ft': `${path}/Crosshair/Line/Generic_01/Crosshair_Line_Generic_01_White_60ft.webm`,
                    '90ft': `${path}/Crosshair/Line/Generic_01/Crosshair_Line_Generic_01_White_90ft.webm`,
                },
                yellow:{
                    '05ft': `${path}/Crosshair/Line/Generic_01/Crosshair_Line_Generic_01_Yellow_05ft.webm`,
                    '15ft': `${path}/Crosshair/Line/Generic_01/Crosshair_Line_Generic_01_Yellow_15ft.webm`,
                    '30ft': `${path}/Crosshair/Line/Generic_01/Crosshair_Line_Generic_01_Yellow_30ft.webm`,
                    '60ft': `${path}/Crosshair/Line/Generic_01/Crosshair_Line_Generic_01_Yellow_60ft.webm`,
                    '90ft': `${path}/Crosshair/Line/Generic_01/Crosshair_Line_Generic_01_Yellow_90ft.webm`,
                },
            },
        },
        ray:{
            fantasy_01:{
                red:{
                    full:{
                        '05ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_Red_05ft.webm`,
                        '15ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_Red_15ft.webm`,
                        '30ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_Red_30ft.webm`,
                        '60ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_Red_60ft.webm`,
                        '90ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_Red_90ft.webm`,
                    },
                    no_base:{
                        '05ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_Red_NoBase_05ft.webm`,
                        '15ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_Red_NoBase_15ft.webm`,
                        '30ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_Red_NoBase_30ft.webm`,
                        '60ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_Red_NoBase_60ft.webm`,
                        '90ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_Red_NoBase_90ft.webm`,
                    },
                },
                teal:{
                    full:{
                        '05ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_Teal_05ft.webm`,
                        '15ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_Teal_15ft.webm`,
                        '30ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_Teal_30ft.webm`,
                        '60ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_Teal_60ft.webm`,
                        '90ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_Teal_90ft.webm`,
                    },
                    no_base:{
                        '05ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_Teal_NoBase_05ft.webm`,
                        '15ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_Teal_NoBase_15ft.webm`,
                        '30ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_Teal_NoBase_30ft.webm`,
                        '60ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_Teal_NoBase_60ft.webm`,
                        '90ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_Teal_NoBase_90ft.webm`,
                    },
                },
                white:{
                    full:{
                        '05ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_White_05ft.webm`,
                        '15ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_White_15ft.webm`,
                        '30ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_White_30ft.webm`,
                        '60ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_White_60ft.webm`,
                        '90ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_White_90ft.webm`,
                    },
                    no_base:{
                        '05ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_White_NoBase_05ft.webm`,
                        '15ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_White_NoBase_15ft.webm`,
                        '30ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_White_NoBase_30ft.webm`,
                        '60ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_White_NoBase_60ft.webm`,
                        '90ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_White_NoBase_90ft.webm`,
                    },
                },
                yellow:{
                    full:{
                        '05ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_Yellow_05ft.webm`,
                        '15ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_Yellow_15ft.webm`,
                        '30ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_Yellow_30ft.webm`,
                        '60ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_Yellow_60ft.webm`,
                        '90ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_Yellow_90ft.webm`,
                    },
                    no_base:{
                        '05ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_Yellow_NoBase_05ft.webm`,
                        '15ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_Yellow_NoBase_15ft.webm`,
                        '30ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_Yellow_NoBase_30ft.webm`,
                        '60ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_Yellow_NoBase_60ft.webm`,
                        '90ft': `${path}/Crosshair/Ray/Fantasy_01/Crosshair_Ray_Fantasy_01_Yellow_NoBase_90ft.webm`,
                    },
                },
            },
        },
        rectangle:{
            fantasy_01:{
                red: {
                    full: {
                        '05x05ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_Red_05x05ft.webm`,
                        '10x05ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_Red_10x05ft.webm`,
                        '10x10ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_Red_10x10ft.webm`,
                        '20x10ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_Red_20x10ft.webm`,
                        '20x20ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_Red_20x20ft.webm`,
                        '40x20ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_Red_40x20ft.webm`,
                    },
                    no_base: {
                        '05x05ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_Red_NoBase_05x05ft.webm`,
                        '10x05ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_Red_NoBase_10x05ft.webm`,
                        '10x10ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_Red_NoBase_10x10ft.webm`,
                        '20x10ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_Red_NoBase_20x10ft.webm`,
                        '20x20ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_Red_NoBase_20x20ft.webm`,
                        '40x20ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_Red_NoBase_40x20ft.webm`,
                    },
                },
                teal: {
                    full: {
                        '05x05ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_Teal_05x05ft.webm`,
                        '10x05ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_Teal_10x05ft.webm`,
                        '10x10ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_Teal_10x10ft.webm`,
                        '20x10ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_Teal_20x10ft.webm`,
                        '20x20ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_Teal_20x20ft.webm`,
                        '40x20ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_Teal_40x20ft.webm`,
                    },
                    no_base: {
                        '05x05ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_Teal_NoBase_05x05ft.webm`,
                        '10x05ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_Teal_NoBase_10x05ft.webm`,
                        '10x10ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_Teal_NoBase_10x10ft.webm`,
                        '20x10ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_Teal_NoBase_20x10ft.webm`,
                        '20x20ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_Teal_NoBase_20x20ft.webm`,
                        '40x20ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_Teal_NoBase_40x20ft.webm`,
                    },
                },
                white: {
                    full: {
                        '05x05ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_White_05x05ft.webm`,
                        '10x05ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_White_10x05ft.webm`,
                        '10x10ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_White_10x10ft.webm`,
                        '20x10ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_White_20x10ft.webm`,
                        '20x20ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_White_20x20ft.webm`,
                        '40x20ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_White_40x20ft.webm`,
                    },
                    no_base: {
                        '05x05ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_White_NoBase_05x05ft.webm`,
                        '10x05ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_White_NoBase_10x05ft.webm`,
                        '10x10ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_White_NoBase_10x10ft.webm`,
                        '20x10ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_White_NoBase_20x10ft.webm`,
                        '20x20ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_White_NoBase_20x20ft.webm`,
                        '40x20ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_White_NoBase_40x20ft.webm`,
                    },
                },
                yellow: {
                    full: {
                        '05x05ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_Yellow_05x05ft.webm`,
                        '10x05ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_Yellow_10x05ft.webm`,
                        '10x10ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_Yellow_10x10ft.webm`,
                        '20x10ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_Yellow_20x10ft.webm`,
                        '20x20ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_Yellow_20x20ft.webm`,
                        '40x20ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_Yellow_40x20ft.webm`,
                    },
                    no_base: {
                        '05x05ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_Yellow_NoBase_05x05ft.webm`,
                        '10x05ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_Yellow_NoBase_10x05ft.webm`,
                        '10x10ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_Yellow_NoBase_10x10ft.webm`,
                        '20x10ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_Yellow_NoBase_20x10ft.webm`,
                        '20x20ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_Yellow_NoBase_20x20ft.webm`,
                        '40x20ft': `${path}/Crosshair/Rectangle/Fantasy_01/Crosshair_Rectangle_Fantasy_01_Yellow_NoBase_40x20ft.webm`,
                    },
                },
            },
        },
        reticle: {
           generic_01: {
                red: `${path}/Crosshair/Reticle/Generic_01/Crosshair_Reticle_Generic_01_Red.webm`,
                teal: `${path}/Crosshair/Reticle/Generic_01/Crosshair_Reticle_Generic_01_Teal.webm`,
                white: `${path}/Crosshair/Reticle/Generic_01/Crosshair_Reticle_Generic_01_White.webm`,
                yellow: `${path}/Crosshair/Reticle/Generic_01/Crosshair_Reticle_Generic_01_Yellow.webm`,
           }, 
           generic_02: {
                red: `${path}/Crosshair/Reticle/Generic_02/Crosshair_Reticle_Generic_02_Red.webm`,
                teal: `${path}/Crosshair/Reticle/Generic_02/Crosshair_Reticle_Generic_02_Teal.webm`,
                white: `${path}/Crosshair/Reticle/Generic_02/Crosshair_Reticle_Generic_02_White.webm`,
                yellow: `${path}/Crosshair/Reticle/Generic_02/Crosshair_Reticle_Generic_02_Yellow.webm`,
           },
        },
    };
    //--------------------
    //DAMAGE
    //--------------------
    database.damage = {
        bludgeoning: {
            '01': {
                red: `${path}/Damage/Bludgeoning/Damage_Bludgeoning_01_Red.webm`,
                yellow: `${path}/Damage/Bludgeoning/Damage_Bludgeoning_01_Yellow.webm`,
                white: `${path}/Damage/Bludgeoning/Damage_Bludgeoning_01_White.webm`,
            },
        },
        piercing: {
            '01': {
                red: `${path}/Damage/Piercing/Damage_Piercing_01_Red.webm`,
                yellow: `${path}/Damage/Piercing/Damage_Piercing_01_Yellow.webm`,
                white: `${path}/Damage/Piercing/Damage_Piercing_01_White.webm`,
            },
        },
        slashing: {
            '01': {
                red: `${path}/Damage/Slashing/Damage_Slashing_01_Red.webm`,
                yellow: `${path}/Damage/Slashing/Damage_Slashing_01_Yellow.webm`,
                white: `${path}/Damage/Slashing/Damage_Slashing_01_White.webm`,
            },
        },
        critical: {
            '01': {
                blue: `${path}/Damage/Critical/Damage_Critical_01_Blue.webm`,
                green: `${path}/Damage/Critical/Damage_Critical_01_Green.webm`,
                orange: `${path}/Damage/Critical/Damage_Critical_01_Orange.webm`,
                purple: `${path}/Damage/Critical/Damage_Critical_01_Purple.webm`,
                red: `${path}/Damage/Critical/Damage_Critical_01_Red.webm`,
                yellow: `${path}/Damage/Critical/Damage_Critical_01_Yellow.webm`,
                white: `${path}/Damage/Critical/Damage_Critical_01_White.webm`,
            },
            '02': {
                blue: `${path}/Damage/Critical/Damage_Critical_02_Blue.webm`,
                green: `${path}/Damage/Critical/Damage_Critical_02_Green.webm`,
                orange: `${path}/Damage/Critical/Damage_Critical_02_Orange.webm`,
                purple: `${path}/Damage/Critical/Damage_Critical_02_Purple.webm`,
                red: `${path}/Damage/Critical/Damage_Critical_02_Red.webm`,
                yellow: `${path}/Damage/Critical/Damage_Critical_02_Yellow.webm`,
                white: `${path}/Damage/Critical/Damage_Critical_02_White.webm`,
            },
            '03': {
                blue: `${path}/Damage/Critical/Damage_Critical_03_Blue.webm`,
                green: `${path}/Damage/Critical/Damage_Critical_03_Green.webm`,
                orange: `${path}/Damage/Critical/Damage_Critical_03_Orange.webm`,
                purple: `${path}/Damage/Critical/Damage_Critical_03_Purple.webm`,
                red: `${path}/Damage/Critical/Damage_Critical_03_Red.webm`,
                yellow: `${path}/Damage/Critical/Damage_Critical_03_Yellow.webm`,
                white: `${path}/Damage/Critical/Damage_Critical_03_White.webm`,
            },
        },
        acid: {
            '01': {
                green: `${path}/Damage/Acid/Damage_Acid_01_Green.webm`,
                teal: `${path}/Damage/Acid/Damage_Acid_01_Teal.webm`,
                red: `${path}/Damage/Acid/Damage_Acid_01_Red.webm`,
            },
        },
        cold: {
            '01': {
                blue: `${path}/Damage/Cold/Damage_Cold_01_Blue.webm`,
                white: `${path}/Damage/Cold/Damage_Cold_01_White.webm`,
                darkpurple: `${path}/Damage/Cold/Damage_Cold_01_Darkpurple.webm`,
            },
        },
        electricity: {
            '01': {
                blue: `${path}/Damage/Electricity/Damage_Electricity_01_Blue.webm`,
                purple: `${path}/Damage/Electricity/Damage_Electricity_01_Purple.webm`,
                yellow: `${path}/Damage/Electricity/Damage_Electricity_01_Yellow.webm`,
            },
        },
        fire: {
            '01': {
                blue: `${path}/Damage/Fire/Damage_Fire_01_Blue.webm`,
                green: `${path}/Damage/Fire/Damage_Fire_01_Green.webm`,
                orange: `${path}/Damage/Fire/Damage_Fire_01_Orange.webm`,
            },
        },
        force: {
            '01': {
                white: `${path}/Damage/Force/Damage_Force_01_White.webm`,
                lightpurple: `${path}/Damage/Force/Damage_Force_01_Lightpurple.webm`,
            },
        },
        necrotic: {
            '01': {
                black: `${path}/Damage/Necrotic/Damage_Necrotic_01_Black.webm`,
                teal: `${path}/Damage/Necrotic/Damage_Necrotic_01_Teal.webm`,
            },
        },
        poison: {
            '01': {
                green: `${path}/Damage/Poison/Damage_Poison_01_Green.webm`,
                purple: `${path}/Damage/Poison/Damage_Poison_01_Purple.webm`,
                yellow: `${path}/Damage/Poison/Damage_Poison_01_Yellow.webm`,
            },
        },
        psychic: {
            '01': {
                pink: `${path}/Damage/Psychic/Damage_Psychic_01_Pink.webm`,
                red: `${path}/Damage/Psychic/Damage_Psychic_01_Red.webm`,
                darkpurple: `${path}/Damage/Psychic/Damage_Psychic_01_Darkpurple.webm`,
            },
        },
        radiant: {
            '01': {
                yellow: `${path}/Damage/Radiant/Damage_Radiant_01_Yellow.webm`,
                rainbow: `${path}/Damage/Radiant/Damage_Radiant_01_Rainbow.webm`,
            },
        },
        thunder: {
            '01': {
                white: `${path}/Damage/Thunder/Damage_Thunder_01_White.webm`,
                lightpurple: `${path}/Damage/Thunder/Damage_Thunder_01_Lightpurple.webm`,
            },
        },
    };
    //--------------------
    //EMOTE
    //--------------------
    database.emote = {
        angry: { 
            '01': `${path}/Emote/Emote_Angry.webm`,
            '02': `${path}/Emote/Emote_Angry_02.webm`,
        },
        blush: { 
            '01': {
                 _markers: {
                    loop: { start: 500, end: 1000 }
                },
                pink: `${path}/Emote/Emote_Blush_Pink.webm`,
                red: `${path}/Emote/Emote_Blush_Red.webm`,
            },
        },
        cigarette: { 
            '01': `${path}/Emote/Emote_Cigarette.webm` 
        },
        confused: { 
            _markers: {
                loop: { start: 500, end: 1500 }
            },
            '01': `${path}/Emote/Emote_Confused.webm`,
        },
        cry: { 
            '01': `${path}/Emote/Emote_Cry.webm` 
        },
        disgusted: { 
            _markers: {
                loop: { start: 500, end: 1500 }
            },
            '01': `${path}/Emote/Emote_Disgusted.webm`,
            '02': `${path}/Emote/Emote_Disgusted_02.webm`, 
        },
        drunk_bubbles: { 
            '01': `${path}/Emote/Emote_DrunkBubbles.webm` 
        },
        laugh: {
            '01': {
                blue: `${path}/Emote/Emote_Laugh_Blue.webm`,
                pink: `${path}/Emote/Emote_Laugh_Pink.webm`,
                yellow: `${path}/Emote/Emote_Laugh_Yellow.webm`,
            },
            '02': {
                blue: `${path}/Emote/Emote_Laugh_02_Blue.webm`,
                pink: `${path}/Emote/Emote_Laugh_02_Pink.webm`,
                yellow: `${path}/Emote/Emote_Laugh_02_Yellow.webm`,
            },
        },
        love: { 
            '01': `${path}/Emote/Emote_Love.webm` 
        },
        nervous: { 
            '01': `${path}/Emote/Emote_Nervous.webm` ,
            '02': `${path}/Emote/Emote_Nervous_02.webm`,
        },
        shout: { 
            '01': `${path}/Emote/Emote_Shout.webm` 
        },
        soul_sucked: { 
            '01': `${path}/Emote/Emote_SoulSucked.webm` 
        },
        surprised: {
            _markers: {
                loop: { start: 200, end: 400 }
            },
            '01': `${path}/Emote/Emote_Surprised.webm`,
            '02': `${path}/Emote/Emote_Surprised_02.webm`,
        },
        whistle: {
            '01': `${path}/Emote/Emote_Whistle.webm`
        },
        emote_bubble: {
            _markers: {
                loop: { start: 1000, end: 2500 }
            },
            confused: `${path}/Emote/Emote_Bubble/Emote_Bubble_Confused.webm`,
            smug: `${path}/Emote/Emote_Bubble/Emote_Bubble_Smug.webm`,
            thank_you: `${path}/Emote/Emote_Bubble/Emote_Bubble_ThankYou.webm`,
            wink: `${path}/Emote/Emote_Bubble/Emote_Bubble_Wink.webm`,
        },
    };
    //--------------------
    //ENVIRONMENT
    //--------------------
    database.environment = {
        background: {
            galaxy: {
                '01': {
                    purple: `${path}/Environment/Background/Galaxy/01/Environment_Background_Galaxy_01_Purple.webm`,
                },
                '02': {
                    red: `${path}/Environment/Background/Galaxy/02/Environment_Background_Galaxy_02_Red.webm`,
                },
            },
        },
        beacon: {
            generic: {
                '01': {
                    _markers: {
                    loop: { start: 1500, end: 3000 }
                    },
                    blue: `${path}/Environment/Beacon/Generic/Environment_Beacon_Generic_01_Blue.webm`,
                    green: `${path}/Environment/Beacon/Generic/Environment_Beacon_Generic_01_Green.webm`,
                    purple: `${path}/Environment/Beacon/Generic/Environment_Beacon_Generic_01_Purple.webm`,
                    red: `${path}/Environment/Beacon/Generic/Environment_Beacon_Generic_01_Red.webm`,
                    teal: `${path}/Environment/Beacon/Generic/Environment_Beacon_Generic_01_Teal.webm`,
                    white: `${path}/Environment/Beacon/Generic/Environment_Beacon_Generic_01_White.webm`,
                    purpleblack: `${path}/Environment/Beacon/Generic/Environment_Beacon_Generic_01_PurpleBlack.webm`,
                    redblack: `${path}/Environment/Beacon/Generic/Environment_Beacon_Generic_01_RedBlack.webm`,
                },
            },
        },
        fog: {
            rolling: {
                '01': {
                    blue: {
                        single: `${path}/Environment/Fog/Rolling/01/Environment_Fog_Rolling_01_Blue_Single.webm`,
                        few: `${path}/Environment/Fog/Rolling/01/Environment_Fog_Rolling_01_Blue_Few.webm`,
                    },
                    green: {
                        single: `${path}/Environment/Fog/Rolling/01/Environment_Fog_Rolling_01_Green_Single.webm`,
                        few: `${path}/Environment/Fog/Rolling/01/Environment_Fog_Rolling_01_Green_Few.webm`,
                    },
                    purple: {
                        single: `${path}/Environment/Fog/Rolling/01/Environment_Fog_Rolling_01_Purple_Single.webm`,
                        few: `${path}/Environment/Fog/Rolling/01/Environment_Fog_Rolling_01_Purple_Few.webm`,
                    },
                    red: {
                        single: `${path}/Environment/Fog/Rolling/01/Environment_Fog_Rolling_01_Red_Single.webm`,
                        few: `${path}/Environment/Fog/Rolling/01/Environment_Fog_Rolling_01_Red_Few.webm`,
                    },
                    teal: {
                        single: `${path}/Environment/Fog/Rolling/01/Environment_Fog_Rolling_01_Teal_Single.webm`,
                        few: `${path}/Environment/Fog/Rolling/01/Environment_Fog_Rolling_01_Teal_Few.webm`,
                    },
                    black: {
                        single: `${path}/Environment/Fog/Rolling/01/Environment_Fog_Rolling_01_Black_Single.webm`,
                        few: `${path}/Environment/Fog/Rolling/01/Environment_Fog_Rolling_01_Black_Few.webm`,
                    },
                    white: {
                        single: `${path}/Environment/Fog/Rolling/01/Environment_Fog_Rolling_01_White_Single.webm`,
                        few: `${path}/Environment/Fog/Rolling/01/Environment_Fog_Rolling_01_White_Few.webm`,
                    },
                },
            },
        },
        lighting: {
            bokeh: {
                gold: {
                    few: `${path}/Environment/Lighting/Bokeh/Bokeh_Gold_Few.webm`,
                    many: `${path}/Environment/Lighting/Bokeh/Bokeh_Gold_Many.webm`,
                    large: `${path}/Environment/Lighting/Bokeh/Bokeh_Gold_Large.webm`,
                },
                orange: {
                    few: `${path}/Environment/Lighting/Bokeh/Bokeh_Orange_Few.webm`,
                    many: `${path}/Environment/Lighting/Bokeh/Bokeh_Orange_Many.webm`,
                    large: `${path}/Environment/Lighting/Bokeh/Bokeh_Orange_Large.webm`,
                },
                white: {
                    few: `${path}/Environment/Lighting/Bokeh/Bokeh_White_Few.webm`,
                    many: `${path}/Environment/Lighting/Bokeh/Bokeh_White_Many.webm`,
                    large: `${path}/Environment/Lighting/Bokeh/Bokeh_White_Large.webm`,
                },
            },
            glow: {
                stylized: {
                    circle: {
                        '01': {
                            green: `${path}/Environment/Lighting/Glow/Stylized/Glow_Stylized_Circle_01_Green.webm`,
                            orange: `${path}/Environment/Lighting/Glow/Stylized/Glow_Stylized_Circle_01_Orange.webm`,
                            teal: `${path}/Environment/Lighting/Glow/Stylized/Glow_Stylized_Circle_01_Teal.webm`,
                        },
                    },
                    pentagon: {
                        '01': {
                            green: `${path}/Environment/Lighting/Glow/Stylized/Glow_Stylized_Pentagon_01_Green.webm`,
                            orange: `${path}/Environment/Lighting/Glow/Stylized/Glow_Stylized_Pentagon_01_Orange.webm`,
                            teal: `${path}/Environment/Lighting/Glow/Stylized/Glow_Stylized_Pentagon_01_Teal.webm`,
                        },
                    },
                },
            },
            god_ray:{
                '01': {
                    purple: `${path}/Environment/Lighting/God_Ray/GodRay_01_Purple.webm`,
                    red: `${path}/Environment/Lighting/God_Ray/GodRay_01_Red.webm`,
                    white: `${path}/Environment/Lighting/God_Ray/GodRay_01_White.webm`,
                    yellow: `${path}/Environment/Lighting/God_Ray/GodRay_01_Yellow.webm`,
                },
                '02': {
                    blue: `${path}/Environment/Lighting/God_Ray/GodRay_02_Blue.webm`,
                    white: `${path}/Environment/Lighting/God_Ray/GodRay_02_White.webm`,
                    yellow: `${path}/Environment/Lighting/God_Ray/GodRay_02_Yellow.webm`,
                    rainbow: `${path}/Environment/Lighting/God_Ray/GodRay_02_Rainbow.webm`,
                },
            },
            shine: {
                '01': {
                    gold: `${path}/Environment/Lighting/Shine/Shine_01_Gold.webm`,
                    rainbow: `${path}/Environment/Lighting/Shine/Shine_01_Rainbow.webm`,
                }, 
            },
        },
        portal: {
            doorway: {
                '01': {
                    center: {
                        one_shot: {
                            _markers: {
                                loop: { start: 750, end: 2750 }
                            },
                            full: {
                                green: `${path}/Environment/Portal/Doorway/01/Center/OneShot/Environment_Portal_Doorway_01_Center_OneShot_Green.webm`,
                                purple: `${path}/Environment/Portal/Doorway/01/Center/OneShot/Environment_Portal_Doorway_01_Center_OneShot_Purple.webm`,
                                yellow: `${path}/Environment/Portal/Doorway/01/Center/OneShot/Environment_Portal_Doorway_01_Center_OneShot_Yellow.webm`,
                            },
                            no_base: {
                                green: `${path}/Environment/Portal/Doorway/01/Center/OneShot/Environment_Portal_Doorway_01_Center_OneShot_Green_NoBase.webm`,
                                purple: `${path}/Environment/Portal/Doorway/01/Center/OneShot/Environment_Portal_Doorway_01_Center_OneShot_Purple_NoBase.webm`,
                                yellow: `${path}/Environment/Portal/Doorway/01/Center/OneShot/Environment_Portal_Doorway_01_Center_OneShot_Yellow_NoBase.webm`,
                            },    
                        },
                        loop: {
                            full: {
                                green: `${path}/Environment/Portal/Doorway/01/Center/Loop/Environment_Portal_Doorway_01_Center_Loop_Green.webm`,
                                purple: `${path}/Environment/Portal/Doorway/01/Center/Loop/Environment_Portal_Doorway_01_Center_Loop_Purple.webm`,
                                yellow: `${path}/Environment/Portal/Doorway/01/Center/Loop/Environment_Portal_Doorway_01_Center_Loop_Yellow.webm`,
                            },
                            no_base: {
                                green: `${path}/Environment/Portal/Doorway/01/Center/Loop/Environment_Portal_Doorway_01_Center_Loop_Green_NoBase.webm`,
                                purple: `${path}/Environment/Portal/Doorway/01/Center/Loop/Environment_Portal_Doorway_01_Center_Loop_Purple_NoBase.webm`,
                                yellow: `${path}/Environment/Portal/Doorway/01/Center/Loop/Environment_Portal_Doorway_01_Center_Loop_Yellow_NoBase.webm`,
                            },    
                        },
                    },
                    side: {
                        one_shot: {
                            _markers: {
                                loop: { start: 750, end: 2750 }
                            },
                            full: {
                                green: `${path}/Environment/Portal/Doorway/01/Side/OneShot/Environment_Portal_Doorway_01_Side_OneShot_Green.webm`,
                                purple: `${path}/Environment/Portal/Doorway/01/Side/OneShot/Environment_Portal_Doorway_01_Side_OneShot_Purple.webm`,
                                yellow: `${path}/Environment/Portal/Doorway/01/Side/OneShot/Environment_Portal_Doorway_01_Side_OneShot_Yellow.webm`,
                            },
                            no_base: {
                                green: `${path}/Environment/Portal/Doorway/01/Side/OneShot/Environment_Portal_Doorway_01_Side_OneShot_Green_NoBase.webm`,
                                purple: `${path}/Environment/Portal/Doorway/01/Side/OneShot/Environment_Portal_Doorway_01_Side_OneShot_Purple_NoBase.webm`,
                                yellow: `${path}/Environment/Portal/Doorway/01/Side/OneShot/Environment_Portal_Doorway_01_Side_OneShot_Yellow_NoBase.webm`,
                            },    
                        },
                        loop: {
                            full: {
                                green: `${path}/Environment/Portal/Doorway/01/Side/Loop/Environment_Portal_Doorway_01_Side_Loop_Green.webm`,
                                purple: `${path}/Environment/Portal/Doorway/01/Side/Loop/Environment_Portal_Doorway_01_Side_Loop_Purple.webm`,
                                yellow: `${path}/Environment/Portal/Doorway/01/Side/Loop/Environment_Portal_Doorway_01_Side_Loop_Yellow.webm`,
                            },
                            no_base: {
                                green: `${path}/Environment/Portal/Doorway/01/Side/Loop/Environment_Portal_Doorway_01_Side_Loop_Green_NoBase.webm`,
                                purple: `${path}/Environment/Portal/Doorway/01/Side/Loop/Environment_Portal_Doorway_01_Side_Loop_Purple_NoBase.webm`,
                                yellow: `${path}/Environment/Portal/Doorway/01/Side/Loop/Environment_Portal_Doorway_01_Side_Loop_Yellow_NoBase.webm`,
                            },    
                        },
                    },
                },
            },
            generic: {
                '01': {
                    center: {
                        one_shot: {
                            _markers: {
                                loop: { start: 750, end: 2750 }
                            },
                            full: {
                                blue: `${path}/Environment/Portal/Generic/01/Center/OneShot/Environment_Portal_Generic_01_Center_OneShot_Blue.webm`,
                                orange: `${path}/Environment/Portal/Generic/01/Center/OneShot/Environment_Portal_Generic_01_Center_OneShot_Orange.webm`,
                                purple: `${path}/Environment/Portal/Generic/01/Center/OneShot/Environment_Portal_Generic_01_Center_OneShot_Purple.webm`,
                                red: `${path}/Environment/Portal/Generic/01/Center/OneShot/Environment_Portal_Generic_01_Center_OneShot_Red.webm`,
                            },
                            no_base: {
                                blue: `${path}/Environment/Portal/Generic/01/Center/OneShot/Environment_Portal_Generic_01_Center_OneShot_Blue_NoBase.webm`,
                                orange: `${path}/Environment/Portal/Generic/01/Center/OneShot/Environment_Portal_Generic_01_Center_OneShot_Orange_NoBase.webm`,
                                purple: `${path}/Environment/Portal/Generic/01/Center/OneShot/Environment_Portal_Generic_01_Center_OneShot_Purple_NoBase.webm`,
                                red: `${path}/Environment/Portal/Generic/01/Center/OneShot/Environment_Portal_Generic_01_Center_OneShot_Red_NoBase.webm`,
                            },
                        },
                        loop: {
                            full: {
                                blue: `${path}/Environment/Portal/Generic/01/Center/Loop/Environment_Portal_Generic_01_Center_Loop_Blue.webm`,
                                orange: `${path}/Environment/Portal/Generic/01/Center/Loop/Environment_Portal_Generic_01_Center_Loop_Orange.webm`,
                                purple: `${path}/Environment/Portal/Generic/01/Center/Loop/Environment_Portal_Generic_01_Center_Loop_Purple.webm`,
                                red: `${path}/Environment/Portal/Generic/01/Center/Loop/Environment_Portal_Generic_01_Center_Loop_Red.webm`,
                            },
                            no_base: {
                                blue: `${path}/Environment/Portal/Generic/01/Center/Loop/Environment_Portal_Generic_01_Center_Loop_Blue_NoBase.webm`,
                                orange: `${path}/Environment/Portal/Generic/01/Center/Loop/Environment_Portal_Generic_01_Center_Loop_Orange_NoBase.webm`,
                                purple: `${path}/Environment/Portal/Generic/01/Center/Loop/Environment_Portal_Generic_01_Center_Loop_Purple_NoBase.webm`,
                                red: `${path}/Environment/Portal/Generic/01/Center/Loop/Environment_Portal_Generic_01_Center_Loop_Red_NoBase.webm`,
                            },
                        },
                    },
                    side: {
                        one_shot: {
                            _markers: {
                                loop: { start: 750, end: 2750 }
                            },
                            full: {
                                blue: `${path}/Environment/Portal/Generic/01/Side/OneShot/Environment_Portal_Generic_01_Side_OneShot_Blue.webm`,
                                orange: `${path}/Environment/Portal/Generic/01/Side/OneShot/Environment_Portal_Generic_01_Side_OneShot_Orange.webm`,
                                purple: `${path}/Environment/Portal/Generic/01/Side/OneShot/Environment_Portal_Generic_01_Side_OneShot_Purple.webm`,
                                red: `${path}/Environment/Portal/Generic/01/Side/OneShot/Environment_Portal_Generic_01_Side_OneShot_Red.webm`,
                            },
                            no_base: {
                                blue: `${path}/Environment/Portal/Generic/01/Side/OneShot/Environment_Portal_Generic_01_Side_OneShot_Blue_NoBase.webm`,
                                orange: `${path}/Environment/Portal/Generic/01/Side/OneShot/Environment_Portal_Generic_01_Side_OneShot_Orange_NoBase.webm`,
                                purple: `${path}/Environment/Portal/Generic/01/Side/OneShot/Environment_Portal_Generic_01_Side_OneShot_Purple_NoBase.webm`,
                                red: `${path}/Environment/Portal/Generic/01/Side/OneShot/Environment_Portal_Generic_01_Side_OneShot_Red_NoBase.webm`,
                            },
                        },
                        loop: {
                            full: {
                                blue: `${path}/Environment/Portal/Generic/01/Side/Loop/Environment_Portal_Generic_01_Side_Loop_Blue.webm`,
                                orange: `${path}/Environment/Portal/Generic/01/Side/Loop/Environment_Portal_Generic_01_Side_Loop_Orange.webm`,
                                purple: `${path}/Environment/Portal/Generic/01/Side/Loop/Environment_Portal_Generic_01_Side_Loop_Purple.webm`,
                                red: `${path}/Environment/Portal/Generic/01/Side/Loop/Environment_Portal_Generic_01_Side_Loop_Red.webm`,
                            },
                            no_base: {
                                blue: `${path}/Environment/Portal/Generic/01/Side/Loop/Environment_Portal_Generic_01_Side_Loop_Blue_NoBase.webm`,
                                orange: `${path}/Environment/Portal/Generic/01/Side/Loop/Environment_Portal_Generic_01_Side_Loop_Orange_NoBase.webm`,
                                purple: `${path}/Environment/Portal/Generic/01/Side/Loop/Environment_Portal_Generic_01_Side_Loop_Purple_NoBase.webm`,
                                red: `${path}/Environment/Portal/Generic/01/Side/Loop/Environment_Portal_Generic_01_Side_Loop_Red_NoBase.webm`,
                            },
                        },
                    },
                },
            },
            tear: {
                '01': {
                    center: {
                        one_shot: {
                            _markers: {
                                loop: { start: 750, end: 2750 }
                            },
                            full: {
                                orange: `${path}/Environment/Portal/Tear/01/Center/OneShot/Environment_Portal_Tear_01_Center_OneShot_Orange.webm`,
                                purple: `${path}/Environment/Portal/Tear/01/Center/OneShot/Environment_Portal_Tear_01_Center_OneShot_Purple.webm`,
                                red: `${path}/Environment/Portal/Tear/01/Center/OneShot/Environment_Portal_Tear_01_Center_OneShot_Red.webm`,
                            },
                            no_base: {
                                orange: `${path}/Environment/Portal/Tear/01/Center/OneShot/Environment_Portal_Tear_01_Center_OneShot_Orange_NoBase.webm`,
                                purple: `${path}/Environment/Portal/Tear/01/Center/OneShot/Environment_Portal_Tear_01_Center_OneShot_Purple_NoBase.webm`,
                                red: `${path}/Environment/Portal/Tear/01/Center/OneShot/Environment_Portal_Tear_01_Center_OneShot_Red_NoBase.webm`,
                            },
                        },
                        loop: {
                            full: {
                                orange: `${path}/Environment/Portal/Tear/01/Center/Loop/Environment_Portal_Tear_01_Center_Loop_Orange.webm`,
                                purple: `${path}/Environment/Portal/Tear/01/Center/Loop/Environment_Portal_Tear_01_Center_Loop_Purple.webm`,
                                red: `${path}/Environment/Portal/Tear/01/Center/Loop/Environment_Portal_Tear_01_Center_Loop_Red.webm`,
                            },
                            no_base: {
                                orange: `${path}/Environment/Portal/Tear/01/Center/Loop/Environment_Portal_Tear_01_Center_Loop_Orange_NoBase.webm`,
                                purple: `${path}/Environment/Portal/Tear/01/Center/Loop/Environment_Portal_Tear_01_Center_Loop_Purple_NoBase.webm`,
                                red: `${path}/Environment/Portal/Tear/01/Center/Loop/Environment_Portal_Tear_01_Center_Loop_Red_NoBase.webm`,
                            },
                        },
                    },
                    side: {
                        one_shot: {
                            _markers: {
                                loop: { start: 750, end: 2750 }
                            },
                            full: {
                                orange: `${path}/Environment/Portal/Tear/01/Side/OneShot/Environment_Portal_Tear_01_Side_OneShot_Orange.webm`,
                                purple: `${path}/Environment/Portal/Tear/01/Side/OneShot/Environment_Portal_Tear_01_Side_OneShot_Purple.webm`,
                                red: `${path}/Environment/Portal/Tear/01/Side/OneShot/Environment_Portal_Tear_01_Side_OneShot_Red.webm`,
                            },
                            no_base: {
                                orange: `${path}/Environment/Portal/Tear/01/Side/OneShot/Environment_Portal_Tear_01_Side_OneShot_Orange_NoBase.webm`,
                                purple: `${path}/Environment/Portal/Tear/01/Side/OneShot/Environment_Portal_Tear_01_Side_OneShot_Purple_NoBase.webm`,
                                red: `${path}/Environment/Portal/Tear/01/Side/OneShot/Environment_Portal_Tear_01_Side_OneShot_Red_NoBase.webm`,
                            },
                        },
                        loop: {
                            full: {
                                orange: `${path}/Environment/Portal/Tear/01/Side/Loop/Environment_Portal_Tear_01_Side_Loop_Orange.webm`,
                                purple: `${path}/Environment/Portal/Tear/01/Side/Loop/Environment_Portal_Tear_01_Side_Loop_Purple.webm`,
                                red: `${path}/Environment/Portal/Tear/01/Side/Loop/Environment_Portal_Tear_01_Side_Loop_Red.webm`,
                            },
                            no_base: {
                                orange: `${path}/Environment/Portal/Tear/01/Side/Loop/Environment_Portal_Tear_01_Side_Loop_Orange_NoBase.webm`,
                                purple: `${path}/Environment/Portal/Tear/01/Side/Loop/Environment_Portal_Tear_01_Side_Loop_Purple_NoBase.webm`,
                                red: `${path}/Environment/Portal/Tear/01/Side/Loop/Environment_Portal_Tear_01_Side_Loop_Red_NoBase.webm`,
                            },    
                        },
                    },
                },
            },
            warp: {
                '01': {
                    center: {
                        one_shot: {
                            _markers: {
                                loop: { start: 750, end: 2750 }
                            },
                            full: {
                                purple: `${path}/Environment/Portal/Warp/01/Center/OneShot/Environment_Portal_Warp_01_Center_OneShot_Purple.webm`,
                                red: `${path}/Environment/Portal/Warp/01/Center/OneShot/Environment_Portal_Warp_01_Center_OneShot_Red.webm`,
                                white: `${path}/Environment/Portal/Warp/01/Center/OneShot/Environment_Portal_Warp_01_Center_OneShot_White.webm`,
                            },
                            no_base: {
                                purple: `${path}/Environment/Portal/Warp/01/Center/OneShot/Environment_Portal_Warp_01_Center_OneShot_Purple_NoBase.webm`,
                                red: `${path}/Environment/Portal/Warp/01/Center/OneShot/Environment_Portal_Warp_01_Center_OneShot_Red_NoBase.webm`,
                                white: `${path}/Environment/Portal/Warp/01/Center/OneShot/Environment_Portal_Warp_01_Center_OneShot_White_NoBase.webm`,
                            },
                        },
                        loop: {
                            full: {
                                purple: `${path}/Environment/Portal/Warp/01/Center/Loop/Environment_Portal_Warp_01_Center_Loop_Purple.webm`,
                                red: `${path}/Environment/Portal/Warp/01/Center/Loop/Environment_Portal_Warp_01_Center_Loop_Red.webm`,
                                white: `${path}/Environment/Portal/Warp/01/Center/Loop/Environment_Portal_Warp_01_Center_Loop_White.webm`,
                            },
                            no_base: {
                                purple: `${path}/Environment/Portal/Warp/01/Center/Loop/Environment_Portal_Warp_01_Center_Loop_Purple_NoBase.webm`,
                                red: `${path}/Environment/Portal/Warp/01/Center/Loop/Environment_Portal_Warp_01_Center_Loop_Red_NoBase.webm`,
                                white: `${path}/Environment/Portal/Warp/01/Center/Loop/Environment_Portal_Warp_01_Center_Loop_White_NoBase.webm`,             
                            },                            
                        },
                    },
                    side: {
                        one_shot: {
                            _markers: {
                                loop: { start: 750, end: 2750 }
                            },
                            full: {
                                purple: `${path}/Environment/Portal/Warp/01/Side/OneShot/Environment_Portal_Warp_01_Side_OneShot_Purple.webm`,
                                red: `${path}/Environment/Portal/Warp/01/Side/OneShot/Environment_Portal_Warp_01_Side_OneShot_Red.webm`,
                                white: `${path}/Environment/Portal/Warp/01/Side/OneShot/Environment_Portal_Warp_01_Side_OneShot_White.webm`,
                            },
                            no_base: {
                                purple: `${path}/Environment/Portal/Warp/01/Side/OneShot/Environment_Portal_Warp_01_Side_OneShot_Purple_NoBase.webm`,
                                red: `${path}/Environment/Portal/Warp/01/Side/OneShot/Environment_Portal_Warp_01_Side_OneShot_Red_NoBase.webm`,
                                white: `${path}/Environment/Portal/Warp/01/Side/OneShot/Environment_Portal_Warp_01_Side_OneShot_White_NoBase.webm`,
                            },
                        },
                        loop: {
                            full: {
                                purple: `${path}/Environment/Portal/Warp/01/Side/Loop/Environment_Portal_Warp_01_Side_Loop_Purple.webm`,
                                red: `${path}/Environment/Portal/Warp/01/Side/Loop/Environment_Portal_Warp_01_Side_Loop_Red.webm`,
                                white: `${path}/Environment/Portal/Warp/01/Side/Loop/Environment_Portal_Warp_01_Side_Loop_White.webm`,
                            },
                            no_base: {
                                purple: `${path}/Environment/Portal/Warp/01/Side/Loop/Environment_Portal_Warp_01_Side_Loop_Purple_NoBase.webm`,
                                red: `${path}/Environment/Portal/Warp/01/Side/Loop/Environment_Portal_Warp_01_Side_Loop_Red_NoBase.webm`,
                                white: `${path}/Environment/Portal/Warp/01/Side/Loop/Environment_Portal_Warp_01_Side_Loop_White_NoBase.webm`,
                            },                           
                        },
                    },
                },
            },
            token: {
                enter: {
                    '01': {
                        center: {
                            white: `${path}/Environment/Portal/Token/Enter/01/Center/Environment_Portal_Token_Enter_01_Center.webm`,
                        },
                        side: {
                            white: `${path}/Environment/Portal/Token/Enter/01/Side/Environment_Portal_Token_Enter_01_Side.webm`,
                        },
                    },
                },
            },
        },
        water: {
            ripples: {
                floating: {
                    '01': {
                        white: `${path}/Environment/Water/Ripples/Floating/Environment_Water_Ripples_Floating_01_White.webm`,
                    },
                    '02': {
                        white: `${path}/Environment/Water/Ripples/Floating/Environment_Water_Ripples_Floating_02_White.webm`,
                    },
                    '03': {
                        white: `${path}/Environment/Water/Ripples/Floating/Environment_Water_Ripples_Floating_03_White.webm`,
                    },
                },
            },
        },
        web: {
            '01': {
                _markers: {
                    loop: { start: 1000, end: 1000 }
                },
                physical: {
                    green: `${path}/Environment/Web/01/Environment_Web_01_Physical_Green.webm`,
                    red: `${path}/Environment/Web/01/Environment_Web_01_Physical_Red.webm`,
                    tan: `${path}/Environment/Web/01/Environment_Web_01_Physical_Tan.webm`,
                    white: `${path}/Environment/Web/01/Environment_Web_01_Physical_White.webm`
                },
                transparent: {
                    green: `${path}/Environment/Web/01/Environment_Web_01_Transparent_Green.webm`,
                    red: `${path}/Environment/Web/01/Environment_Web_01_Transparent_Red.webm`,
                    tan: `${path}/Environment/Web/01/Environment_Web_01_Transparent_Tan.webm`,
                    white: `${path}/Environment/Web/01/Environment_Web_01_Transparent_White.webm`
                },
            },
            '02': {
                _markers: {
                    loop: { start: 1000, end: 1000 }
                },
                physical: {
                    green: `${path}/Environment/Web/02/Environment_Web_02_Physical_Green.webm`,
                    red: `${path}/Environment/Web/02/Environment_Web_02_Physical_Red.webm`,
                    tan: `${path}/Environment/Web/02/Environment_Web_02_Physical_Tan.webm`,
                    white: `${path}/Environment/Web/02/Environment_Web_02_Physical_White.webm`
                },
                transparent: {
                    green: `${path}/Environment/Web/02/Environment_Web_02_Transparent_Green.webm`,
                    red: `${path}/Environment/Web/02/Environment_Web_02_Transparent_Red.webm`,
                    tan: `${path}/Environment/Web/02/Environment_Web_02_Transparent_Tan.webm`,
                    white: `${path}/Environment/Web/02/Environment_Web_02_Transparent_White.webm`
                },
            },
            '03': {
                _markers: {
                    loop: { start: 1000, end: 1000 }
                },
                physical: {
                    green: `${path}/Environment/Web/03/Environment_Web_03_Physical_Green.webm`,
                    red: `${path}/Environment/Web/03/Environment_Web_03_Physical_Red.webm`,
                    tan: `${path}/Environment/Web/03/Environment_Web_03_Physical_Tan.webm`,
                    white: `${path}/Environment/Web/03/Environment_Web_03_Physical_White.webm`
                },
                transparent: {
                    green: `${path}/Environment/Web/03/Environment_Web_03_Transparent_Green.webm`,
                    red: `${path}/Environment/Web/03/Environment_Web_03_Transparent_Red.webm`,
                    tan: `${path}/Environment/Web/03/Environment_Web_03_Transparent_Tan.webm`,
                    white: `${path}/Environment/Web/03/Environment_Web_03_Transparent_White.webm`
                },
            },
            '04': {
                _markers: {
                    loop: { start: 1000, end: 1000 }
                },
                physical: {
                    green: `${path}/Environment/Web/04/Environment_Web_04_Physical_Green.webm`,
                    red: `${path}/Environment/Web/04/Environment_Web_04_Physical_Red.webm`,
                    tan: `${path}/Environment/Web/04/Environment_Web_04_Physical_Tan.webm`,
                    white: `${path}/Environment/Web/04/Environment_Web_04_Physical_White.webm`
                },
                transparent: {
                    green: `${path}/Environment/Web/04/Environment_Web_04_Transparent_Green.webm`,
                    red: `${path}/Environment/Web/04/Environment_Web_04_Transparent_Red.webm`,
                    tan: `${path}/Environment/Web/04/Environment_Web_04_Transparent_Tan.webm`,
                    white: `${path}/Environment/Web/04/Environment_Web_04_Transparent_White.webm`
                },
            },
            '05': {
                _markers: {
                    loop: { start: 1000, end: 1000 }
                },
                physical: {
                    green: `${path}/Environment/Web/05/Environment_Web_05_Physical_Green.webm`,
                    red: `${path}/Environment/Web/05/Environment_Web_05_Physical_Red.webm`,
                    tan: `${path}/Environment/Web/05/Environment_Web_05_Physical_Tan.webm`,
                    white: `${path}/Environment/Web/05/Environment_Web_05_Physical_White.webm`
                },
                transparent: {
                    green: `${path}/Environment/Web/05/Environment_Web_05_Transparent_Green.webm`,
                    red: `${path}/Environment/Web/05/Environment_Web_05_Transparent_Red.webm`,
                    tan: `${path}/Environment/Web/05/Environment_Web_05_Transparent_Tan.webm`,
                    white: `${path}/Environment/Web/05/Environment_Web_05_Transparent_White.webm`
                },
            },
        },
        wisp: {
            '01': {
                blue: {
                    single: `${path}/Environment/Wisp/01/Environment_Wisp_01_Blue_Single.webm`,
                    few: `${path}/Environment/Wisp/01/Environment_Wisp_01_Blue_Few.webm`,
                },
                green: {
                    single: `${path}/Environment/Wisp/01/Environment_Wisp_01_Green_Single.webm`,
                    few: `${path}/Environment/Wisp/01/Environment_Wisp_01_Green_Few.webm`,
                },
                purple: {
                    single: `${path}/Environment/Wisp/01/Environment_Wisp_01_Purple_Single.webm`,
                    few: `${path}/Environment/Wisp/01/Environment_Wisp_01_Purple_Few.webm`,
                },
                teal: {
                    single: `${path}/Environment/Wisp/01/Environment_Wisp_01_Teal_Single.webm`,
                    few: `${path}/Environment/Wisp/01/Environment_Wisp_01_Teal_Few.webm`,
                },
            },
        },
    };
    //--------------------
    //FIRE
    //--------------------
    database.fire = {
        '01': {
            blue: `${path}/Fire/Fire_01/Fire_01_Blue.webm`,
            green: `${path}/Fire/Fire_01/Fire_01_Green.webm`,
            orange: `${path}/Fire/Fire_01/Fire_01_Orange.webm`,
            teal: `${path}/Fire/Fire_01/Fire_01_Teal.webm`,
            white: `${path}/Fire/Fire_01/Fire_01_White.webm`,
            colorless: `${path}/Fire/Fire_01/Fire_01_Colorless.webm`,
        },
        '02': {
            blue: `${path}/Fire/Fire_02/Fire_02_Blue.webm`,
            green: `${path}/Fire/Fire_02/Fire_02_Green.webm`,
            orange: `${path}/Fire/Fire_02/Fire_02_Orange.webm`,
            teal: `${path}/Fire/Fire_02/Fire_02_Teal.webm`,
            white: `${path}/Fire/Fire_02/Fire_02_White.webm`,
        },
        '03': {
            _markers: {
                loop: { start: 500, end: 1500 }
            },
            blue: `${path}/Fire/Fire_03/Fire_03_Blue.webm`,
            green: `${path}/Fire/Fire_03/Fire_03_Green.webm`,
            orange: `${path}/Fire/Fire_03/Fire_03_Orange.webm`,
            teal: `${path}/Fire/Fire_03/Fire_03_Teal.webm`,
            white: `${path}/Fire/Fire_03/Fire_03_White.webm`,
            redorange: `${path}/Fire/Fire_03/Fire_03_RedOrange.webm`,
        },
        fire_dragon: {
            _markers: {
                loop: { start: 1000, end: 5000 }    
            },
            '01': `${path}/Fire/Fire_Dragon/FireDragon_01.webm`,
        }
    };
    //--------------------
    //LIGHTNING
    //--------------------
    database.lightning = {
        '01': {
            blue: `${path}/Lightning/Lightning_01/Lightning_01_Blue.webm`,
            purple: `${path}/Lightning/Lightning_01/Lightning_01_Purple.webm`,
            teal: `${path}/Lightning/Lightning_01/Lightning_01_Teal.webm`,
            yellow: `${path}/Lightning/Lightning_01/Lightning_01_Yellow.webm`,
            colorless: `${path}/Lightning/Lightning_01/Lightning_01_Colorless.webm`,
        },
        '02': {
            blue: `${path}/Lightning/Lightning_02/Lightning_02_Blue.webm`,
            purple: `${path}/Lightning/Lightning_02/Lightning_02_Purple.webm`,
            teal: `${path}/Lightning/Lightning_02/Lightning_02_Teal.webm`,
            yellow: `${path}/Lightning/Lightning_02/Lightning_02_Yellow.webm`,
            colorless: `${path}/Lightning/Lightning_02/Lightning_02_Colorless.webm`,
        },
        '03': {
            blue: `${path}/Lightning/Lightning_03/Lightning_03_Blue.webm`,
            purple: `${path}/Lightning/Lightning_03/Lightning_03_Purple.webm`,
            teal: `${path}/Lightning/Lightning_03/Lightning_03_Teal.webm`,
            yellow: `${path}/Lightning/Lightning_03/Lightning_03_Yellow.webm`,
            colorless: `${path}/Lightning/Lightning_03/Lightning_03_Colorless.webm`,
        },
        '04': {
            blue: `${path}/Lightning/Lightning_04/Lightning_04_Blue.webm`,
            purple: `${path}/Lightning/Lightning_04/Lightning_04_Purple.webm`,
            teal: `${path}/Lightning/Lightning_04/Lightning_04_Teal.webm`,
            yellow: `${path}/Lightning/Lightning_04/Lightning_04_Yellow.webm`,
            colorless: `${path}/Lightning/Lightning_04/Lightning_04_Colorless.webm`,
        },
        lightning_bolt: {
            _template: 'line',
            blue: {
                '05ft': `${path}/Lightning/Lightning_Bolt/Lightning_Bolt_Blue_05ft.webm`,
                '15ft': `${path}/Lightning/Lightning_Bolt/Lightning_Bolt_Blue_15ft.webm`,
                '30ft': `${path}/Lightning/Lightning_Bolt/Lightning_Bolt_Blue_30ft.webm`,
                '60ft': `${path}/Lightning/Lightning_Bolt/Lightning_Bolt_Blue_60ft.webm`,
                '90ft': `${path}/Lightning/Lightning_Bolt/Lightning_Bolt_Blue_90ft.webm`,
            },
            purple: {
                '05ft': `${path}/Lightning/Lightning_Bolt/Lightning_Bolt_Purple_05ft.webm`,
                '15ft': `${path}/Lightning/Lightning_Bolt/Lightning_Bolt_Purple_15ft.webm`,
                '30ft': `${path}/Lightning/Lightning_Bolt/Lightning_Bolt_Purple_30ft.webm`,
                '60ft': `${path}/Lightning/Lightning_Bolt/Lightning_Bolt_Purple_60ft.webm`,
                '90ft': `${path}/Lightning/Lightning_Bolt/Lightning_Bolt_Purple_90ft.webm`,
            },
            teal: {
                '05ft': `${path}/Lightning/Lightning_Bolt/Lightning_Bolt_Teal_05ft.webm`,
                '15ft': `${path}/Lightning/Lightning_Bolt/Lightning_Bolt_Teal_15ft.webm`,
                '30ft': `${path}/Lightning/Lightning_Bolt/Lightning_Bolt_Teal_30ft.webm`,
                '60ft': `${path}/Lightning/Lightning_Bolt/Lightning_Bolt_Teal_60ft.webm`,
                '90ft': `${path}/Lightning/Lightning_Bolt/Lightning_Bolt_Teal_90ft.webm`,
            },
            yellow: {
                '05ft': `${path}/Lightning/Lightning_Bolt/Lightning_Bolt_Yellow_05ft.webm`,
                '15ft': `${path}/Lightning/Lightning_Bolt/Lightning_Bolt_Yellow_15ft.webm`,
                '30ft': `${path}/Lightning/Lightning_Bolt/Lightning_Bolt_Yellow_30ft.webm`,
                '60ft': `${path}/Lightning/Lightning_Bolt/Lightning_Bolt_Yellow_60ft.webm`,
                '90ft': `${path}/Lightning/Lightning_Bolt/Lightning_Bolt_Yellow_90ft.webm`,
            },
            colorless: {
                '05ft': `${path}/Lightning/Lightning_Bolt/Lightning_Bolt_Colorless_05ft.webm`,
                '15ft': `${path}/Lightning/Lightning_Bolt/Lightning_Bolt_Colorless_15ft.webm`,
                '30ft': `${path}/Lightning/Lightning_Bolt/Lightning_Bolt_Colorless_30ft.webm`,
                '60ft': `${path}/Lightning/Lightning_Bolt/Lightning_Bolt_Colorless_60ft.webm`,
                '90ft': `${path}/Lightning/Lightning_Bolt/Lightning_Bolt_Colorless_90ft.webm`,
            },
        },
    };
    //--------------------
    //NATURE
    //--------------------
    database.nature = {
        flower:{
            particle:{
                '01': {
                    blue: `${path}/Nature/Flower/Particle/Flower_Particle_01_Blue.webm`,
                    pink: `${path}/Nature/Flower/Particle/Flower_Particle_01_Pink.webm`,
                    red: `${path}/Nature/Flower/Particle/Flower_Particle_01_Red.webm`,
                    white: `${path}/Nature/Flower/Particle/Flower_Particle_01_White.webm`,
                },
            },
            rose: {
                '01': {
                    _markers: {
                        loop: { start: 2000, end: 2500 },
                        forcedEnd: 2500
                    },
                    blue: `${path}/Nature/Flower/Rose/01/Nature_Rose_01_Blue.webm`,
                    pink: `${path}/Nature/Flower/Rose/01/Nature_Rose_01_Pink.webm`,
                    red: `${path}/Nature/Flower/Rose/01/Nature_Rose_01_Red.webm`,
                    white: `${path}/Nature/Flower/Rose/01/Nature_Rose_01_White.webm`,
                },
            },
            token_mask: {
                '01': {
                    blue: `${path}/Nature/Flower/Token_Mask/01/Nature_Flower_TokenMask_01_Blue.webm`,
                    pink: `${path}/Nature/Flower/Token_Mask/01/Nature_Flower_TokenMask_01_Pink.webm`,
                    red: `${path}/Nature/Flower/Token_Mask/01/Nature_Flower_TokenMask_01_Red.webm`,
                    white: `${path}/Nature/Flower/Token_Mask/01/Nature_Flower_TokenMask_01_White.webm`,    
                },
                '01_reversed': {
                    blue: `${path}/Nature/Flower/Token_Mask/01/Nature_Flower_TokenMask_01_Reversed_Blue.webm`,
                    pink: `${path}/Nature/Flower/Token_Mask/01/Nature_Flower_TokenMask_01_Reversed_Pink.webm`,
                    red: `${path}/Nature/Flower/Token_Mask/01/Nature_Flower_TokenMask_01_Reversed_Red.webm`,
                    white: `${path}/Nature/Flower/Token_Mask/01/Nature_Flower_TokenMask_01_Reversed_White.webm`,
                },
            },
        },
        leaves: {
            particle: {
                '01': {
                    green: `${path}/Nature/Leaves/Particle/01/Nature_Leaves_Particle_01_Green.webm`,
                    yellow: `${path}/Nature/Leaves/Particle/01/Nature_Leaves_Particle_01_Yellow.webm`,
                    greenpink: `${path}/Nature/Leaves/Particle/01/Nature_Leaves_Particle_01_GreenPink.webm`,
                    greenyellow: `${path}/Nature/Leaves/Particle/01/Nature_Leaves_Particle_01_GreenYellow.webm`,
                    orangeyellow: `${path}/Nature/Leaves/Particle/01/Nature_Leaves_Particle_01_OrangeYellow.webm`,
                },
            },
            token_mask: {
                '01': {
                    green: `${path}/Nature/Leaves/Token_Mask/01/Nature_Leaves_TokenMask_01_Green.webm`,
                    yellow: `${path}/Nature/Leaves/Token_Mask/01/Nature_Leaves_TokenMask_01_Yellow.webm`,
                    greenpink: `${path}/Nature/Leaves/Token_Mask/01/Nature_Leaves_TokenMask_01_GreenPink.webm`,
                    greenyellow: `${path}/Nature/Leaves/Token_Mask/01/Nature_Leaves_TokenMask_01_GreenYellow.webm`,
                    orangeyellow: `${path}/Nature/Leaves/Token_Mask/01/Nature_Leaves_TokenMask_01_OrangeYellow.webm`,
                },
                '01_reversed': {
                    green: `${path}/Nature/Leaves/Token_Mask/01/Nature_Leaves_TokenMask_01_Reversed_Green.webm`,
                    yellow: `${path}/Nature/Leaves/Token_Mask/01/Nature_Leaves_TokenMask_01_Reversed_Yellow.webm`,
                    greenpink: `${path}/Nature/Leaves/Token_Mask/01/Nature_Leaves_TokenMask_01_Reversed_GreenPink.webm`,
                    greenyellow: `${path}/Nature/Leaves/Token_Mask/01/Nature_Leaves_TokenMask_01_Reversed_GreenYellow.webm`,
                    orangeyellow: `${path}/Nature/Leaves/Token_Mask/01/Nature_Leaves_TokenMask_01_Reversed_OrangeYellow.webm`,
                },
            },
        },
        vine: {
            normal: {
                '01': {
                    _markers: {
                        loop: { start: 750, end: 750 }    
                    },
                    color: {
                        green: `${path}/Nature/Vine/Normal/01/Nature_Vine_Normal_01_Color_Green.webm`,
                        red: `${path}/Nature/Vine/Normal/01/Nature_Vine_Normal_01_Color_Red.webm`,
                        teal: `${path}/Nature/Vine/Normal/01/Nature_Vine_Normal_01_Color_Teal.webm`,
                    },
                    physical: {
                        green: `${path}/Nature/Vine/Normal/01/Nature_Vine_Normal_01_Physical_Green.webm`,
                        red: `${path}/Nature/Vine/Normal/01/Nature_Vine_Normal_01_Physical_Red.webm`,
                        teal: `${path}/Nature/Vine/Normal/01/Nature_Vine_Normal_01_Physical_Teal.webm`,
                    },
                },
                attack: {
                    '01': {
                        _template: 'rope_attack',
                        color: {
                            green: `${path}/Nature/Vine/Normal/Attack/01/Nature_Vine_Normal_Attack_01_Color_Green_Normal_01.webm`,
                            red: `${path}/Nature/Vine/Normal/Attack/01/Nature_Vine_Normal_Attack_01_Color_Red_Normal_01.webm`,
                            teal: `${path}/Nature/Vine/Normal/Attack/01/Nature_Vine_Normal_Attack_01_Color_Teal_Normal_01.webm`,
                        },
                        physical: {
                            green: `${path}/Nature/Vine/Normal/Attack/01/Nature_Vine_Normal_Attack_01_Physical_Green_Normal_01.webm`,
                            red: `${path}/Nature/Vine/Normal/Attack/01/Nature_Vine_Normal_Attack_01_Physical_Red_Normal_01.webm`,
                            teal: `${path}/Nature/Vine/Normal/Attack/01/Nature_Vine_Normal_Attack_01_Physical_Teal_Normal_01.webm`,
                        },
                    },
                },
                circle: {
                    '01': {
                        _markers: {
                            loop: { start: 2500, end: 2500 }    
                        },
                        color: {
                            green: {
                                radius_10ft: `${path}/Nature/Vine/Normal/Circle/01/Nature_Vine_Normal_Circle_01_Color_Green_10ft.webm`,
                                radius_20ft: `${path}/Nature/Vine/Normal/Circle/01/Nature_Vine_Normal_Circle_01_Color_Green_20ft.webm`,
                                radius_30ft: `${path}/Nature/Vine/Normal/Circle/01/Nature_Vine_Normal_Circle_01_Color_Green_30ft.webm`,
                            },
                            red: {
                                radius_10ft: `${path}/Nature/Vine/Normal/Circle/01/Nature_Vine_Normal_Circle_01_Color_Red_10ft.webm`,
                                radius_20ft: `${path}/Nature/Vine/Normal/Circle/01/Nature_Vine_Normal_Circle_01_Color_Red_20ft.webm`,
                                radius_30ft: `${path}/Nature/Vine/Normal/Circle/01/Nature_Vine_Normal_Circle_01_Color_Red_30ft.webm`,
                            },
                            teal: {
                                radius_10ft: `${path}/Nature/Vine/Normal/Circle/01/Nature_Vine_Normal_Circle_01_Color_Teal_10ft.webm`,
                                radius_20ft: `${path}/Nature/Vine/Normal/Circle/01/Nature_Vine_Normal_Circle_01_Color_Teal_20ft.webm`,
                                radius_30ft: `${path}/Nature/Vine/Normal/Circle/01/Nature_Vine_Normal_Circle_01_Color_Teal_30ft.webm`,
                            },
                        },
                        physical: {
                            green: {
                                radius_10ft: `${path}/Nature/Vine/Normal/Circle/01/Nature_Vine_Normal_Circle_01_Physical_Green_10ft.webm`,
                                radius_20ft: `${path}/Nature/Vine/Normal/Circle/01/Nature_Vine_Normal_Circle_01_Physical_Green_20ft.webm`,
                                radius_30ft: `${path}/Nature/Vine/Normal/Circle/01/Nature_Vine_Normal_Circle_01_Physical_Green_30ft.webm`,
                            },
                            red: {
                                radius_10ft: `${path}/Nature/Vine/Normal/Circle/01/Nature_Vine_Normal_Circle_01_Physical_Red_10ft.webm`,
                                radius_20ft: `${path}/Nature/Vine/Normal/Circle/01/Nature_Vine_Normal_Circle_01_Physical_Red_20ft.webm`,
                                radius_30ft: `${path}/Nature/Vine/Normal/Circle/01/Nature_Vine_Normal_Circle_01_Physical_Red_30ft.webm`,
                            },
                            teal: {
                                radius_10ft: `${path}/Nature/Vine/Normal/Circle/01/Nature_Vine_Normal_Circle_01_Physical_Teal_10ft.webm`,
                                radius_20ft: `${path}/Nature/Vine/Normal/Circle/01/Nature_Vine_Normal_Circle_01_Physical_Teal_20ft.webm`,
                                radius_30ft: `${path}/Nature/Vine/Normal/Circle/01/Nature_Vine_Normal_Circle_01_Physical_Teal_30ft.webm`,
                            },
                        },
                    },
                },
                ranged: {
                    '01': {
                        _template: 'ranged_01',
                        color: {
                            normal: {
                                green: {
                                    '05ft': `${path}/Nature/Vine/Normal/Ranged/01/Nature_Vine_Normal_Ranged_01_Color_Normal_Green_05ft.webm`,
                                    '15ft': `${path}/Nature/Vine/Normal/Ranged/01/Nature_Vine_Normal_Ranged_01_Color_Normal_Green_15ft.webm`,
                                    '30ft': `${path}/Nature/Vine/Normal/Ranged/01/Nature_Vine_Normal_Ranged_01_Color_Normal_Green_30ft.webm`,
                                    '60ft': `${path}/Nature/Vine/Normal/Ranged/01/Nature_Vine_Normal_Ranged_01_Color_Normal_Green_60ft.webm`,
                                    '90ft': `${path}/Nature/Vine/Normal/Ranged/01/Nature_Vine_Normal_Ranged_01_Color_Normal_Green_90ft.webm`,
                                },
                                red: {
                                    '05ft': `${path}/Nature/Vine/Normal/Ranged/01/Nature_Vine_Normal_Ranged_01_Color_Normal_Red_05ft.webm`,
                                    '15ft': `${path}/Nature/Vine/Normal/Ranged/01/Nature_Vine_Normal_Ranged_01_Color_Normal_Red_15ft.webm`,
                                    '30ft': `${path}/Nature/Vine/Normal/Ranged/01/Nature_Vine_Normal_Ranged_01_Color_Normal_Red_30ft.webm`,
                                    '60ft': `${path}/Nature/Vine/Normal/Ranged/01/Nature_Vine_Normal_Ranged_01_Color_Normal_Red_60ft.webm`,
                                    '90ft': `${path}/Nature/Vine/Normal/Ranged/01/Nature_Vine_Normal_Ranged_01_Color_Normal_Red_90ft.webm`,
                                },
                                teal: {
                                    '05ft': `${path}/Nature/Vine/Normal/Ranged/01/Nature_Vine_Normal_Ranged_01_Color_Normal_Teal_05ft.webm`,
                                    '15ft': `${path}/Nature/Vine/Normal/Ranged/01/Nature_Vine_Normal_Ranged_01_Color_Normal_Teal_15ft.webm`,
                                    '30ft': `${path}/Nature/Vine/Normal/Ranged/01/Nature_Vine_Normal_Ranged_01_Color_Normal_Teal_30ft.webm`,
                                    '60ft': `${path}/Nature/Vine/Normal/Ranged/01/Nature_Vine_Normal_Ranged_01_Color_Normal_Teal_60ft.webm`,
                                    '90ft': `${path}/Nature/Vine/Normal/Ranged/01/Nature_Vine_Normal_Ranged_01_Color_Normal_Teal_90ft.webm`,
                                },
                            },
                        },
                        physical: {
                            normal: {
                                green: {
                                    '05ft': `${path}/Nature/Vine/Normal/Ranged/01/Nature_Vine_Normal_Ranged_01_Physical_Normal_Green_05ft.webm`,
                                    '15ft': `${path}/Nature/Vine/Normal/Ranged/01/Nature_Vine_Normal_Ranged_01_Physical_Normal_Green_15ft.webm`,
                                    '30ft': `${path}/Nature/Vine/Normal/Ranged/01/Nature_Vine_Normal_Ranged_01_Physical_Normal_Green_30ft.webm`,
                                    '60ft': `${path}/Nature/Vine/Normal/Ranged/01/Nature_Vine_Normal_Ranged_01_Physical_Normal_Green_60ft.webm`,
                                    '90ft': `${path}/Nature/Vine/Normal/Ranged/01/Nature_Vine_Normal_Ranged_01_Physical_Normal_Green_90ft.webm`,
                                },
                                red: {
                                    '05ft': `${path}/Nature/Vine/Normal/Ranged/01/Nature_Vine_Normal_Ranged_01_Physical_Normal_Red_05ft.webm`,
                                    '15ft': `${path}/Nature/Vine/Normal/Ranged/01/Nature_Vine_Normal_Ranged_01_Physical_Normal_Red_15ft.webm`,
                                    '30ft': `${path}/Nature/Vine/Normal/Ranged/01/Nature_Vine_Normal_Ranged_01_Physical_Normal_Red_30ft.webm`,
                                    '60ft': `${path}/Nature/Vine/Normal/Ranged/01/Nature_Vine_Normal_Ranged_01_Physical_Normal_Red_60ft.webm`,
                                    '90ft': `${path}/Nature/Vine/Normal/Ranged/01/Nature_Vine_Normal_Ranged_01_Physical_Normal_Red_90ft.webm`,
                                },
                                teal: {
                                    '05ft': `${path}/Nature/Vine/Normal/Ranged/01/Nature_Vine_Normal_Ranged_01_Physical_Normal_Teal_05ft.webm`,
                                    '15ft': `${path}/Nature/Vine/Normal/Ranged/01/Nature_Vine_Normal_Ranged_01_Physical_Normal_Teal_15ft.webm`,
                                    '30ft': `${path}/Nature/Vine/Normal/Ranged/01/Nature_Vine_Normal_Ranged_01_Physical_Normal_Teal_30ft.webm`,
                                    '60ft': `${path}/Nature/Vine/Normal/Ranged/01/Nature_Vine_Normal_Ranged_01_Physical_Normal_Teal_60ft.webm`,
                                    '90ft': `${path}/Nature/Vine/Normal/Ranged/01/Nature_Vine_Normal_Ranged_01_Physical_Normal_Teal_90ft.webm`,
                                },
                            },
                        },
                    }
                },
                token: {
                    '01': {
                        _markers: {
                            loop: { start: 1750, end: 2000 },
                            forcedEnd: 2000
                        },
                        color: {
                            green: `${path}/Nature/Vine/Normal/Token/01/Nature_Vine_Normal_Token_01_Color_Green.webm`,
                            red: `${path}/Nature/Vine/Normal/Token/01/Nature_Vine_Normal_Token_01_Color_Red.webm`,
                            teal: `${path}/Nature/Vine/Normal/Token/01/Nature_Vine_Normal_Token_01_Color_Teal.webm`,
                        },
                        physical: {
                            green: `${path}/Nature/Vine/Normal/Token/01/Nature_Vine_Normal_Token_01_Physical_Green.webm`,
                            red: `${path}/Nature/Vine/Normal/Token/01/Nature_Vine_Normal_Token_01_Physical_Red.webm`,
                            teal: `${path}/Nature/Vine/Normal/Token/01/Nature_Vine_Normal_Token_01_Physical_Teal.webm`,
                        },
                    },
                },
            },
            rose: {
                '01': {
                    _markers: {
                        loop: { start: 750, end: 750 }    
                    },
                    physical: {
                        greenred: `${path}/Nature/Vine/Rose/01/Nature_Vine_Rose_01_Physical_GreenRed.webm`,
                    },
                },
                attack: {
                    '01': {
                        _template: 'rope_attack',
                        physical: {
                            greenred: `${path}/Nature/Vine/Rose/Attack/01/Nature_Vine_Rose_Attack_01_Physical_GreenRed_Normal_01.webm`,
                        },
                    },
                },
                ranged: {
                    '01': {
                        _template: 'ranged_01',
                        physical: {
                            normal: {
                                greenred: {
                                    '05ft': `${path}/Nature/Vine/Rose/Ranged/01/Nature_Vine_Rose_Ranged_01_Physical_Normal_GreenRed_05ft.webm`,
                                    '15ft': `${path}/Nature/Vine/Rose/Ranged/01/Nature_Vine_Rose_Ranged_01_Physical_Normal_GreenRed_15ft.webm`,
                                    '30ft': `${path}/Nature/Vine/Rose/Ranged/01/Nature_Vine_Rose_Ranged_01_Physical_Normal_GreenRed_30ft.webm`,
                                    '60ft': `${path}/Nature/Vine/Rose/Ranged/01/Nature_Vine_Rose_Ranged_01_Physical_Normal_GreenRed_60ft.webm`,
                                    '90ft': `${path}/Nature/Vine/Rose/Ranged/01/Nature_Vine_Rose_Ranged_01_Physical_Normal_GreenRed_90ft.webm`,
                                },
                            },
                        },
                    }
                },
                token: {
                    '01': {
                        _markers: {
                            loop: { start: 1750, end: 2000 },
                            forcedEnd: 2000
                        },
                        physical: {
                            greenred: `${path}/Nature/Vine/Rose/Token/01/Nature_Vine_Rose_Token_01_Physical_GreenRed.webm`,
                        },
                    },
                },
            },            
            thorny: {
                '01': {
                    _markers: {
                        loop: { start: 750, end: 750 }    
                    },
                    color: {
                        green: `${path}/Nature/Vine/Thorny/01/Nature_Vine_Thorny_01_Color_Green.webm`,
                        red: `${path}/Nature/Vine/Thorny/01/Nature_Vine_Thorny_01_Color_Red.webm`,
                        teal: `${path}/Nature/Vine/Thorny/01/Nature_Vine_Thorny_01_Color_Teal.webm`,
                    },
                    physical: {
                        green: `${path}/Nature/Vine/Thorny/01/Nature_Vine_Thorny_01_Physical_Green.webm`,
                        red: `${path}/Nature/Vine/Thorny/01/Nature_Vine_Thorny_01_Physical_Red.webm`,
                        teal: `${path}/Nature/Vine/Thorny/01/Nature_Vine_Thorny_01_Physical_Teal.webm`,
                    },
                },
                attack: {
                    '01': {
                        _template: 'rope_attack',
                        color: {
                            green: `${path}/Nature/Vine/Thorny/Attack/01/Nature_Vine_Thorny_Attack_01_Color_Green_Normal_01.webm`,
                            red: `${path}/Nature/Vine/Thorny/Attack/01/Nature_Vine_Thorny_Attack_01_Color_Red_Normal_01.webm`,
                            teal: `${path}/Nature/Vine/Thorny/Attack/01/Nature_Vine_Thorny_Attack_01_Color_Teal_Normal_01.webm`,
                        },
                        physical: {
                            green: `${path}/Nature/Vine/Thorny/Attack/01/Nature_Vine_Thorny_Attack_01_Physical_Green_Normal_01.webm`,
                            red: `${path}/Nature/Vine/Thorny/Attack/01/Nature_Vine_Thorny_Attack_01_Physical_Red_Normal_01.webm`,
                            teal: `${path}/Nature/Vine/Thorny/Attack/01/Nature_Vine_Thorny_Attack_01_Physical_Teal_Normal_01.webm`,
                        },
                    },
                },
                circle: {
                    '01': {
                        _markers: {
                            loop: { start: 2500, end: 2500 }    
                        },
                        color: {
                            green: {
                                radius_10ft: `${path}/Nature/Vine/Thorny/Circle/01/Nature_Vine_Thorny_Circle_01_Color_Green_10ft.webm`,
                                radius_20ft: `${path}/Nature/Vine/Thorny/Circle/01/Nature_Vine_Thorny_Circle_01_Color_Green_20ft.webm`,
                                radius_30ft: `${path}/Nature/Vine/Thorny/Circle/01/Nature_Vine_Thorny_Circle_01_Color_Green_30ft.webm`,
                            },
                            red: {
                                radius_10ft: `${path}/Nature/Vine/Thorny/Circle/01/Nature_Vine_Thorny_Circle_01_Color_Red_10ft.webm`,
                                radius_20ft: `${path}/Nature/Vine/Thorny/Circle/01/Nature_Vine_Thorny_Circle_01_Color_Red_20ft.webm`,
                                radius_30ft: `${path}/Nature/Vine/Thorny/Circle/01/Nature_Vine_Thorny_Circle_01_Color_Red_30ft.webm`,
                            },
                            teal: {
                                radius_10ft: `${path}/Nature/Vine/Thorny/Circle/01/Nature_Vine_Thorny_Circle_01_Color_Teal_10ft.webm`,
                                radius_20ft: `${path}/Nature/Vine/Thorny/Circle/01/Nature_Vine_Thorny_Circle_01_Color_Teal_20ft.webm`,
                                radius_30ft: `${path}/Nature/Vine/Thorny/Circle/01/Nature_Vine_Thorny_Circle_01_Color_Teal_30ft.webm`,
                            },
                        },
                        physical: {
                            green: {
                                radius_10ft: `${path}/Nature/Vine/Thorny/Circle/01/Nature_Vine_Thorny_Circle_01_Physical_Green_10ft.webm`,
                                radius_20ft: `${path}/Nature/Vine/Thorny/Circle/01/Nature_Vine_Thorny_Circle_01_Physical_Green_20ft.webm`,
                                radius_30ft: `${path}/Nature/Vine/Thorny/Circle/01/Nature_Vine_Thorny_Circle_01_Physical_Green_30ft.webm`,
                            },
                            red: {
                                radius_10ft: `${path}/Nature/Vine/Thorny/Circle/01/Nature_Vine_Thorny_Circle_01_Physical_Red_10ft.webm`,
                                radius_20ft: `${path}/Nature/Vine/Thorny/Circle/01/Nature_Vine_Thorny_Circle_01_Physical_Red_20ft.webm`,
                                radius_30ft: `${path}/Nature/Vine/Thorny/Circle/01/Nature_Vine_Thorny_Circle_01_Physical_Red_30ft.webm`,
                            },
                            teal: {
                                radius_10ft: `${path}/Nature/Vine/Thorny/Circle/01/Nature_Vine_Thorny_Circle_01_Physical_Teal_10ft.webm`,
                                radius_20ft: `${path}/Nature/Vine/Thorny/Circle/01/Nature_Vine_Thorny_Circle_01_Physical_Teal_20ft.webm`,
                                radius_30ft: `${path}/Nature/Vine/Thorny/Circle/01/Nature_Vine_Thorny_Circle_01_Physical_Teal_30ft.webm`,
                            },
                        },
                    },
                },
                ranged: {
                    '01': {
                        _template: 'ranged_01',
                        color: {
                            normal: {
                                green: {
                                    '05ft': `${path}/Nature/Vine/Thorny/Ranged/01/Nature_Vine_Thorny_Ranged_01_Color_Normal_Green_05ft.webm`,
                                    '15ft': `${path}/Nature/Vine/Thorny/Ranged/01/Nature_Vine_Thorny_Ranged_01_Color_Normal_Green_15ft.webm`,
                                    '30ft': `${path}/Nature/Vine/Thorny/Ranged/01/Nature_Vine_Thorny_Ranged_01_Color_Normal_Green_30ft.webm`,
                                    '60ft': `${path}/Nature/Vine/Thorny/Ranged/01/Nature_Vine_Thorny_Ranged_01_Color_Normal_Green_60ft.webm`,
                                    '90ft': `${path}/Nature/Vine/Thorny/Ranged/01/Nature_Vine_Thorny_Ranged_01_Color_Normal_Green_90ft.webm`,
                                },
                                red: {
                                    '05ft': `${path}/Nature/Vine/Thorny/Ranged/01/Nature_Vine_Thorny_Ranged_01_Color_Normal_Red_05ft.webm`,
                                    '15ft': `${path}/Nature/Vine/Thorny/Ranged/01/Nature_Vine_Thorny_Ranged_01_Color_Normal_Red_15ft.webm`,
                                    '30ft': `${path}/Nature/Vine/Thorny/Ranged/01/Nature_Vine_Thorny_Ranged_01_Color_Normal_Red_30ft.webm`,
                                    '60ft': `${path}/Nature/Vine/Thorny/Ranged/01/Nature_Vine_Thorny_Ranged_01_Color_Normal_Red_60ft.webm`,
                                    '90ft': `${path}/Nature/Vine/Thorny/Ranged/01/Nature_Vine_Thorny_Ranged_01_Color_Normal_Red_90ft.webm`,
                                },
                                teal: {
                                    '05ft': `${path}/Nature/Vine/Thorny/Ranged/01/Nature_Vine_Thorny_Ranged_01_Color_Normal_Teal_05ft.webm`,
                                    '15ft': `${path}/Nature/Vine/Thorny/Ranged/01/Nature_Vine_Thorny_Ranged_01_Color_Normal_Teal_15ft.webm`,
                                    '30ft': `${path}/Nature/Vine/Thorny/Ranged/01/Nature_Vine_Thorny_Ranged_01_Color_Normal_Teal_30ft.webm`,
                                    '60ft': `${path}/Nature/Vine/Thorny/Ranged/01/Nature_Vine_Thorny_Ranged_01_Color_Normal_Teal_60ft.webm`,
                                    '90ft': `${path}/Nature/Vine/Thorny/Ranged/01/Nature_Vine_Thorny_Ranged_01_Color_Normal_Teal_90ft.webm`,
                                },
                            },
                        },
                        physical: {
                            normal: {
                                green: {
                                    '05ft': `${path}/Nature/Vine/Thorny/Ranged/01/Nature_Vine_Thorny_Ranged_01_Physical_Normal_Green_05ft.webm`,
                                    '15ft': `${path}/Nature/Vine/Thorny/Ranged/01/Nature_Vine_Thorny_Ranged_01_Physical_Normal_Green_15ft.webm`,
                                    '30ft': `${path}/Nature/Vine/Thorny/Ranged/01/Nature_Vine_Thorny_Ranged_01_Physical_Normal_Green_30ft.webm`,
                                    '60ft': `${path}/Nature/Vine/Thorny/Ranged/01/Nature_Vine_Thorny_Ranged_01_Physical_Normal_Green_60ft.webm`,
                                    '90ft': `${path}/Nature/Vine/Thorny/Ranged/01/Nature_Vine_Thorny_Ranged_01_Physical_Normal_Green_90ft.webm`,
                                },
                                red: {
                                    '05ft': `${path}/Nature/Vine/Thorny/Ranged/01/Nature_Vine_Thorny_Ranged_01_Physical_Normal_Red_05ft.webm`,
                                    '15ft': `${path}/Nature/Vine/Thorny/Ranged/01/Nature_Vine_Thorny_Ranged_01_Physical_Normal_Red_15ft.webm`,
                                    '30ft': `${path}/Nature/Vine/Thorny/Ranged/01/Nature_Vine_Thorny_Ranged_01_Physical_Normal_Red_30ft.webm`,
                                    '60ft': `${path}/Nature/Vine/Thorny/Ranged/01/Nature_Vine_Thorny_Ranged_01_Physical_Normal_Red_60ft.webm`,
                                    '90ft': `${path}/Nature/Vine/Thorny/Ranged/01/Nature_Vine_Thorny_Ranged_01_Physical_Normal_Red_90ft.webm`,
                                },
                                teal: {
                                    '05ft': `${path}/Nature/Vine/Thorny/Ranged/01/Nature_Vine_Thorny_Ranged_01_Physical_Normal_Teal_05ft.webm`,
                                    '15ft': `${path}/Nature/Vine/Thorny/Ranged/01/Nature_Vine_Thorny_Ranged_01_Physical_Normal_Teal_15ft.webm`,
                                    '30ft': `${path}/Nature/Vine/Thorny/Ranged/01/Nature_Vine_Thorny_Ranged_01_Physical_Normal_Teal_30ft.webm`,
                                    '60ft': `${path}/Nature/Vine/Thorny/Ranged/01/Nature_Vine_Thorny_Ranged_01_Physical_Normal_Teal_60ft.webm`,
                                    '90ft': `${path}/Nature/Vine/Thorny/Ranged/01/Nature_Vine_Thorny_Ranged_01_Physical_Normal_Teal_90ft.webm`,
                                },
                            },
                        },
                    }
                },
                token: {
                    '01': {
                        _markers: {
                            loop: { start: 1750, end: 2000 },
                            forcedEnd: 2000
                        },
                        color: {
                            green: `${path}/Nature/Vine/Thorny/Token/01/Nature_Vine_Thorny_Token_01_Color_Green.webm`,
                            red: `${path}/Nature/Vine/Thorny/Token/01/Nature_Vine_Thorny_Token_01_Color_Red.webm`,
                            teal: `${path}/Nature/Vine/Thorny/Token/01/Nature_Vine_Thorny_Token_01_Color_Teal.webm`,
                        },
                        physical: {
                            green: `${path}/Nature/Vine/Thorny/Token/01/Nature_Vine_Thorny_Token_01_Physical_Green.webm`,
                            red: `${path}/Nature/Vine/Thorny/Token/01/Nature_Vine_Thorny_Token_01_Physical_Red.webm`,
                            teal: `${path}/Nature/Vine/Thorny/Token/01/Nature_Vine_Thorny_Token_01_Physical_Teal.webm`,
                        },
                    },
                },
            },            
        }
    };
    //-------------------
    //OBJECTS
    //-------------------
    database.objects = {
        biological: {
            hand: {
                demon_hand: {
                    ranged: {
                        '01': {
                            _template: 'ranged_01',
                            color: {
                                latch: {
                                    _markers: {
                                        loop: { start: 1500, end: 1500 },
                                        forcedEnd: 1500
                                    },
                                    green: {
                                        '05ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Color_Latch_Green_05ft.webm`,
                                        '15ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Color_Latch_Green_15ft.webm`,
                                        '30ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Color_Latch_Green_30ft.webm`,
                                        '60ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Color_Latch_Green_60ft.webm`,
                                        '90ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Color_Latch_Green_90ft.webm`,
                                    },
                                    red: {
                                        '05ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Color_Latch_Red_05ft.webm`,
                                        '15ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Color_Latch_Red_15ft.webm`,
                                        '30ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Color_Latch_Red_30ft.webm`,
                                        '60ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Color_Latch_Red_60ft.webm`,
                                        '90ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Color_Latch_Red_90ft.webm`,
                                    },
                                    darkpurple: {
                                        '05ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Color_Latch_DarkPurple_05ft.webm`,
                                        '15ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Color_Latch_DarkPurple_15ft.webm`,
                                        '30ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Color_Latch_DarkPurple_30ft.webm`,
                                        '60ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Color_Latch_DarkPurple_60ft.webm`,
                                        '90ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Color_Latch_DarkPurple_90ft.webm`,
                                    },
                                },
                                normal: {
                                    green: {
                                        '05ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Color_Normal_Green_05ft.webm`,
                                        '15ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Color_Normal_Green_15ft.webm`,
                                        '30ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Color_Normal_Green_30ft.webm`,
                                        '60ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Color_Normal_Green_60ft.webm`,
                                        '90ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Color_Normal_Green_90ft.webm`,
                                    },
                                    red: {
                                        '05ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Color_Normal_Red_05ft.webm`,
                                        '15ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Color_Normal_Red_15ft.webm`,
                                        '30ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Color_Normal_Red_30ft.webm`,
                                        '60ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Color_Normal_Red_60ft.webm`,
                                        '90ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Color_Normal_Red_90ft.webm`,
                                    },
                                    darkpurple: {
                                        '05ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Color_Normal_Darkpurple_05ft.webm`,
                                        '15ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Color_Normal_Darkpurple_15ft.webm`,
                                        '30ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Color_Normal_Darkpurple_30ft.webm`,
                                        '60ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Color_Normal_Darkpurple_60ft.webm`,
                                        '90ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Color_Normal_Darkpurple_90ft.webm`,
                                    },
                                },
                            },
                            physical: {
                                latch: {
                                    _markers: {
                                        loop: { start: 1500, end: 1500 },
                                        forcedEnd: 1500
                                    },                                    
                                    purple: {
                                        '05ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Latch_Purple_05ft.webm`,
                                        '15ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Latch_Purple_15ft.webm`,
                                        '30ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Latch_Purple_30ft.webm`,
                                        '60ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Latch_Purple_60ft.webm`,
                                        '90ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Latch_Purple_90ft.webm`,
                                    },
                                    red: {
                                        '05ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Latch_Red_05ft.webm`,
                                        '15ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Latch_Red_15ft.webm`,
                                        '30ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Latch_Red_30ft.webm`,
                                        '60ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Latch_Red_60ft.webm`,
                                        '90ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Latch_Red_90ft.webm`,
                                    },
                                    teal: {
                                        '05ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Latch_Teal_05ft.webm`,
                                        '15ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Latch_Teal_15ft.webm`,
                                        '30ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Latch_Teal_30ft.webm`,
                                        '60ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Latch_Teal_60ft.webm`,
                                        '90ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Latch_Teal_90ft.webm`,
                                    },
                                },
                                normal: {
                                    purple: {
                                        '05ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Normal_Purple_05ft.webm`,
                                        '15ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Normal_Purple_15ft.webm`,
                                        '30ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Normal_Purple_30ft.webm`,
                                        '60ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Normal_Purple_60ft.webm`,
                                        '90ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Normal_Purple_90ft.webm`,
                                    },
                                    red: {
                                        '05ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Normal_Red_05ft.webm`,
                                        '15ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Normal_Red_15ft.webm`,
                                        '30ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Normal_Red_30ft.webm`,
                                        '60ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Normal_Red_60ft.webm`,
                                        '90ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Normal_Red_90ft.webm`,
                                    },
                                    teal: {
                                        '05ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Normal_Teal_05ft.webm`,
                                        '15ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Normal_Teal_15ft.webm`,
                                        '30ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Normal_Teal_30ft.webm`,
                                        '60ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Normal_Teal_60ft.webm`,
                                        '90ft': `${path}/Objects/Biological/Hand/Demon_Hand/Ranged/01/Objects_Biological_Hand_Demon_Hand_Ranged_01_Physical_Normal_Teal_90ft.webm`,
                                    },    
                                },
                            },
                        },
                    },
                },
                spectral_hand: {
                    ranged: {
                        '01': {
                            _template: 'ranged_01',                            
                            generic: {
                                latch: {
                                    _markers: {
                                        loop: { start: 1500, end: 1500 },
                                        forcedEnd: 1500
                                    },
                                    blue: {
                                        '05ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Latch_Blue_05ft.webm`,
                                        '15ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Latch_Blue_15ft.webm`,
                                        '30ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Latch_Blue_30ft.webm`,
                                        '60ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Latch_Blue_60ft.webm`,
                                        '90ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Latch_Blue_90ft.webm`,
                                    },
                                    teal: {
                                        '05ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Latch_Teal_05ft.webm`,
                                        '15ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Latch_Teal_15ft.webm`,
                                        '30ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Latch_Teal_30ft.webm`,
                                        '60ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Latch_Teal_60ft.webm`,
                                        '90ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Latch_Teal_90ft.webm`,
                                    },
                                    white: {
                                        '05ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Latch_White_05ft.webm`,
                                        '15ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Latch_White_15ft.webm`,
                                        '30ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Latch_White_30ft.webm`,
                                        '60ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Latch_White_60ft.webm`,
                                        '90ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Latch_White_90ft.webm`,
                                    },
                                },
                                normal: {
                                    blue: {
                                        '05ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Normal_Blue_05ft.webm`,
                                        '15ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Normal_Blue_15ft.webm`,
                                        '30ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Normal_Blue_30ft.webm`,
                                        '60ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Normal_Blue_60ft.webm`,
                                        '90ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Normal_Blue_90ft.webm`,
                                    },
                                    teal: {
                                        '05ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Normal_Teal_05ft.webm`,
                                        '15ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Normal_Teal_15ft.webm`,
                                        '30ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Normal_Teal_30ft.webm`,
                                        '60ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Normal_Teal_60ft.webm`,
                                        '90ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Normal_Teal_90ft.webm`,
                                    },
                                    white: {
                                        '05ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Normal_White_05ft.webm`,
                                        '15ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Normal_White_15ft.webm`,
                                        '30ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Normal_White_30ft.webm`,
                                        '60ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Normal_White_60ft.webm`,
                                        '90ft': `${path}/Objects/Biological/Hand/Spectral_Hand/Ranged/01/Objects_Biological_Hand_Spectral_Hand_Ranged_01_Generic_Normal_White_90ft.webm`,
                                    },
                                },
                            },
                        },
                    },
                },
            },
            tentacle: {
                '01': {
                    physical: {
                        loop: {
                            _markers: {
                                loop: { start: 1000, end: 3000 },
                            },                            
                            orange: {
                                '01': `${path}/Objects/Biological/Tentacle/01/Physical/Loop/Objects_Biological_Tentacle_01_Physical_Loop_Orange_01.webm`,
                                '02': `${path}/Objects/Biological/Tentacle/01/Physical/Loop/Objects_Biological_Tentacle_01_Physical_Loop_Orange_02.webm`,
                                '03': `${path}/Objects/Biological/Tentacle/01/Physical/Loop/Objects_Biological_Tentacle_01_Physical_Loop_Orange_03.webm`,
                            },
                            pink: {
                                '01': `${path}/Objects/Biological/Tentacle/01/Physical/Loop/Objects_Biological_Tentacle_01_Physical_Loop_Pink_01.webm`,
                                '02': `${path}/Objects/Biological/Tentacle/01/Physical/Loop/Objects_Biological_Tentacle_01_Physical_Loop_Pink_02.webm`,
                                '03': `${path}/Objects/Biological/Tentacle/01/Physical/Loop/Objects_Biological_Tentacle_01_Physical_Loop_Pink_03.webm`,
                            },
                            purple: {
                                '01': `${path}/Objects/Biological/Tentacle/01/Physical/Loop/Objects_Biological_Tentacle_01_Physical_Loop_Purple_01.webm`,
                                '02': `${path}/Objects/Biological/Tentacle/01/Physical/Loop/Objects_Biological_Tentacle_01_Physical_Loop_Purple_02.webm`,
                                '03': `${path}/Objects/Biological/Tentacle/01/Physical/Loop/Objects_Biological_Tentacle_01_Physical_Loop_Purple_03.webm`,
                            },
                        },
                        one_shot: {
                            orange: {
                                '01': `${path}/Objects/Biological/Tentacle/01/Physical/OneShot/Objects_Biological_Tentacle_01_Physical_OneShot_Orange_01.webm`,
                                '02': `${path}/Objects/Biological/Tentacle/01/Physical/OneShot/Objects_Biological_Tentacle_01_Physical_OneShot_Orange_02.webm`,
                                '03': `${path}/Objects/Biological/Tentacle/01/Physical/OneShot/Objects_Biological_Tentacle_01_Physical_OneShot_Orange_03.webm`,
                            },
                            pink: {
                                '01': `${path}/Objects/Biological/Tentacle/01/Physical/OneShot/Objects_Biological_Tentacle_01_Physical_OneShot_Pink_01.webm`,
                                '02': `${path}/Objects/Biological/Tentacle/01/Physical/OneShot/Objects_Biological_Tentacle_01_Physical_OneShot_Pink_02.webm`,
                                '03': `${path}/Objects/Biological/Tentacle/01/Physical/OneShot/Objects_Biological_Tentacle_01_Physical_OneShot_Pink_03.webm`,
                            },
                            purple: {
                                '01': `${path}/Objects/Biological/Tentacle/01/Physical/OneShot/Objects_Biological_Tentacle_01_Physical_OneShot_Purple_01.webm`,
                                '02': `${path}/Objects/Biological/Tentacle/01/Physical/OneShot/Objects_Biological_Tentacle_01_Physical_OneShot_Purple_02.webm`,
                                '03': `${path}/Objects/Biological/Tentacle/01/Physical/OneShot/Objects_Biological_Tentacle_01_Physical_OneShot_Purple_03.webm`,
                            },
                        },
                    },
                    shadow: {
                        loop: {
                            _markers: {
                                loop: { start: 1000, end: 3000 },
                            },                                    
                            black: {
                                '01': `${path}/Objects/Biological/Tentacle/01/Shadow/Loop/Objects_Biological_Tentacle_01_Shadow_Loop_Black_01.webm`,
                                '02': `${path}/Objects/Biological/Tentacle/01/Shadow/Loop/Objects_Biological_Tentacle_01_Shadow_Loop_Black_02.webm`,
                                '03': `${path}/Objects/Biological/Tentacle/01/Shadow/Loop/Objects_Biological_Tentacle_01_Shadow_Loop_Black_03.webm`,
                            },
                        },
                        one_shot: {
                            black: {
                                '01': `${path}/Objects/Biological/Tentacle/01/Shadow/OneShot/Objects_Biological_Tentacle_01_Shadow_OneShot_Black_01.webm`,
                                '02': `${path}/Objects/Biological/Tentacle/01/Shadow/OneShot/Objects_Biological_Tentacle_01_Shadow_OneShot_Black_02.webm`,
                                '03': `${path}/Objects/Biological/Tentacle/01/Shadow/OneShot/Objects_Biological_Tentacle_01_Shadow_OneShot_Black_03.webm`,
                            },
                        },
                    },
                    spectral: {
                        loop: {
                            _markers: {
                                loop: { start: 1000, end: 3000 },
                            },        
                            blue: {
                                '01': `${path}/Objects/Biological/Tentacle/01/Spectral/Loop/Objects_Biological_Tentacle_01_Spectral_Loop_Blue_01.webm`,
                                '02': `${path}/Objects/Biological/Tentacle/01/Spectral/Loop/Objects_Biological_Tentacle_01_Spectral_Loop_Blue_02.webm`,
                                '03': `${path}/Objects/Biological/Tentacle/01/Spectral/Loop/Objects_Biological_Tentacle_01_Spectral_Loop_Blue_03.webm`,
                            },
                            teal: {
                                '01': `${path}/Objects/Biological/Tentacle/01/Spectral/Loop/Objects_Biological_Tentacle_01_Spectral_Loop_Teal_01.webm`,
                                '02': `${path}/Objects/Biological/Tentacle/01/Spectral/Loop/Objects_Biological_Tentacle_01_Spectral_Loop_Teal_02.webm`,
                                '03': `${path}/Objects/Biological/Tentacle/01/Spectral/Loop/Objects_Biological_Tentacle_01_Spectral_Loop_Teal_03.webm`,
                            },
                            white: {
                                '01': `${path}/Objects/Biological/Tentacle/01/Spectral/Loop/Objects_Biological_Tentacle_01_Spectral_Loop_White_01.webm`,
                                '02': `${path}/Objects/Biological/Tentacle/01/Spectral/Loop/Objects_Biological_Tentacle_01_Spectral_Loop_White_02.webm`,
                                '03': `${path}/Objects/Biological/Tentacle/01/Spectral/Loop/Objects_Biological_Tentacle_01_Spectral_Loop_White_03.webm`,
                            },
                        },
                        one_shot: {
                            blue: {
                                '01': `${path}/Objects/Biological/Tentacle/01/Spectral/OneShot/Objects_Biological_Tentacle_01_Spectral_OneShot_Blue_01.webm`,
                                '02': `${path}/Objects/Biological/Tentacle/01/Spectral/OneShot/Objects_Biological_Tentacle_01_Spectral_OneShot_Blue_02.webm`,
                                '03': `${path}/Objects/Biological/Tentacle/01/Spectral/OneShot/Objects_Biological_Tentacle_01_Spectral_OneShot_Blue_03.webm`,
                            },
                            teal: {
                                '01': `${path}/Objects/Biological/Tentacle/01/Spectral/OneShot/Objects_Biological_Tentacle_01_Spectral_OneShot_Teal_01.webm`,
                                '02': `${path}/Objects/Biological/Tentacle/01/Spectral/OneShot/Objects_Biological_Tentacle_01_Spectral_OneShot_Teal_02.webm`,
                                '03': `${path}/Objects/Biological/Tentacle/01/Spectral/OneShot/Objects_Biological_Tentacle_01_Spectral_OneShot_Teal_03.webm`,
                            },
                            white: {
                                '01': `${path}/Objects/Biological/Tentacle/01/Spectral/OneShot/Objects_Biological_Tentacle_01_Spectral_OneShot_White_01.webm`,
                                '02': `${path}/Objects/Biological/Tentacle/01/Spectral/OneShot/Objects_Biological_Tentacle_01_Spectral_OneShot_White_02.webm`,
                                '03': `${path}/Objects/Biological/Tentacle/01/Spectral/OneShot/Objects_Biological_Tentacle_01_Spectral_OneShot_White_03.webm`,
                            },
                        },
                    },
                },
                attack: {
                    '01': {
                        physical: {
                            orange: `${path}/Objects/Biological/Tentacle/Attack/01/Physical/Objects_Biological_Tentacle_Attack_01_Physical_Orange_Normal_01.webm`,
                            pink: `${path}/Objects/Biological/Tentacle/Attack/01/Physical/Objects_Biological_Tentacle_Attack_01_Physical_Pink_Normal_01.webm`,
                            purple: `${path}/Objects/Biological/Tentacle/Attack/01/Physical/Objects_Biological_Tentacle_Attack_01_Physical_Purple_Normal_01.webm`,
                        },
                        shadow: {
                            black: `${path}/Objects/Biological/Tentacle/Attack/01/Shadow/Objects_Biological_Tentacle_Attack_01_Shadow_Black_Normal_01.webm`,
                        },
                        spectral: {
                            blue: `${path}/Objects/Biological/Tentacle/Attack/01/Spectral/Objects_Biological_Tentacle_Attack_01_Spectral_Blue_Normal_01.webm`,
                            teal: `${path}/Objects/Biological/Tentacle/Attack/01/Spectral/Objects_Biological_Tentacle_Attack_01_Spectral_Teal_Normal_01.webm`,
                            white: `${path}/Objects/Biological/Tentacle/Attack/01/Spectral/Objects_Biological_Tentacle_Attack_01_Spectral_White_Normal_01.webm`,
                        },
                    },
                },
                circle: {
                    '01': {
                        physical: {
                            orange: `${path}/Objects/Biological/Tentacle/Circle/01/Physical/Objects_Biological_Tentacle_Circle_01_Physical_Orange.webm`,
                            pink: `${path}/Objects/Biological/Tentacle/Circle/01/Physical/Objects_Biological_Tentacle_Circle_01_Physical_Pink.webm`,
                            purple: `${path}/Objects/Biological/Tentacle/Circle/01/Physical/Objects_Biological_Tentacle_Circle_01_Physical_Purple.webm`,
                        },
                        shadow: {
                            black: `${path}/Objects/Biological/Tentacle/Circle/01/Shadow/Objects_Biological_Tentacle_Circle_01_Shadow_Black.webm`,
                        },
                        spectral: {
                            blue: `${path}/Objects/Biological/Tentacle/Circle/01/Spectral/Objects_Biological_Tentacle_Circle_01_Spectral_Blue.webm`,
                            teal: `${path}/Objects/Biological/Tentacle/Circle/01/Spectral/Objects_Biological_Tentacle_Circle_01_Spectral_Teal.webm`,
                            white: `${path}/Objects/Biological/Tentacle/Circle/01/Spectral/Objects_Biological_Tentacle_Circle_01_Spectral_White.webm`,
                        },
                    },
                    ring: {
                        '01': {
                            physical: {
                                loop: {
                                    _markers: {
                                        loop: { start: 1000, end: 3000 },
                                    },      
                                    orange: {
                                        radius_10ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Physical/Loop/Objects_Biological_Tentacle_Circle_Ring_01_Physical_Loop_Orange_10ft.webm`,
                                        radius_20ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Physical/Loop/Objects_Biological_Tentacle_Circle_Ring_01_Physical_Loop_Orange_20ft.webm`,
                                        radius_30ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Physical/Loop/Objects_Biological_Tentacle_Circle_Ring_01_Physical_Loop_Orange_30ft.webm`,
                                    },
                                    pink: {
                                        radius_10ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Physical/Loop/Objects_Biological_Tentacle_Circle_Ring_01_Physical_Loop_Pink_10ft.webm`,
                                        radius_20ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Physical/Loop/Objects_Biological_Tentacle_Circle_Ring_01_Physical_Loop_Pink_20ft.webm`,
                                        radius_30ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Physical/Loop/Objects_Biological_Tentacle_Circle_Ring_01_Physical_Loop_Pink_30ft.webm`,
                                    },
                                    purple: {
                                        radius_10ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Physical/Loop/Objects_Biological_Tentacle_Circle_Ring_01_Physical_Loop_Purple_10ft.webm`,
                                        radius_20ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Physical/Loop/Objects_Biological_Tentacle_Circle_Ring_01_Physical_Loop_Purple_20ft.webm`,
                                        radius_30ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Physical/Loop/Objects_Biological_Tentacle_Circle_Ring_01_Physical_Loop_Purple_30ft.webm`,
                                    },
                                },
                                one_shot: {
                                    orange: {
                                        radius_10ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Physical/OneShot/Objects_Biological_Tentacle_Circle_Ring_01_Physical_OneShot_Orange_10ft.webm`,
                                        radius_20ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Physical/OneShot/Objects_Biological_Tentacle_Circle_Ring_01_Physical_OneShot_Orange_20ft.webm`,
                                        radius_30ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Physical/OneShot/Objects_Biological_Tentacle_Circle_Ring_01_Physical_OneShot_Orange_30ft.webm`,
                                    },
                                    pink: {
                                        radius_10ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Physical/OneShot/Objects_Biological_Tentacle_Circle_Ring_01_Physical_OneShot_Pink_10ft.webm`,
                                        radius_20ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Physical/OneShot/Objects_Biological_Tentacle_Circle_Ring_01_Physical_OneShot_Pink_20ft.webm`,
                                        radius_30ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Physical/OneShot/Objects_Biological_Tentacle_Circle_Ring_01_Physical_OneShot_Pink_30ft.webm`,
                                    },
                                    purple: {
                                        radius_10ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Physical/OneShot/Objects_Biological_Tentacle_Circle_Ring_01_Physical_OneShot_Purple_10ft.webm`,
                                        radius_20ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Physical/OneShot/Objects_Biological_Tentacle_Circle_Ring_01_Physical_OneShot_Purple_20ft.webm`,
                                        radius_30ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Physical/OneShot/Objects_Biological_Tentacle_Circle_Ring_01_Physical_OneShot_Purple_30ft.webm`,
                                    },
                                },
                            },
                            shadow: {
                                loop: {
                                    _markers: {
                                        loop: { start: 1000, end: 3000 },
                                    },                                          
                                    black: {
                                        radius_10ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Shadow/Loop/Objects_Biological_Tentacle_Circle_Ring_01_Shadow_Loop_Black_10ft.webm`,
                                        radius_20ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Shadow/Loop/Objects_Biological_Tentacle_Circle_Ring_01_Shadow_Loop_Black_20ft.webm`,
                                        radius_30ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Shadow/Loop/Objects_Biological_Tentacle_Circle_Ring_01_Shadow_Loop_Black_30ft.webm`,
                                    },
                                },
                                one_shot: {
                                    black: {
                                        radius_10ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Shadow/OneShot/Objects_Biological_Tentacle_Circle_Ring_01_Shadow_OneShot_Black_10ft.webm`,
                                        radius_20ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Shadow/OneShot/Objects_Biological_Tentacle_Circle_Ring_01_Shadow_OneShot_Black_20ft.webm`,
                                        radius_30ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Shadow/OneShot/Objects_Biological_Tentacle_Circle_Ring_01_Shadow_OneShot_Black_30ft.webm`,
                                    },
                                },
                            },
                            spectral: {
                                loop: {
                                    _markers: {
                                        loop: { start: 1000, end: 3000 },
                                    },                                        
                                    blue: {
                                        radius_10ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Spectral/Loop/Objects_Biological_Tentacle_Circle_Ring_01_Spectral_Loop_Blue_10ft.webm`,
                                        radius_20ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Spectral/Loop/Objects_Biological_Tentacle_Circle_Ring_01_Spectral_Loop_Blue_20ft.webm`,
                                        radius_30ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Spectral/Loop/Objects_Biological_Tentacle_Circle_Ring_01_Spectral_Loop_Blue_30ft.webm`,
                                    },
                                    teal: {
                                        radius_10ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Spectral/Loop/Objects_Biological_Tentacle_Circle_Ring_01_Spectral_Loop_Teal_10ft.webm`,
                                        radius_20ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Spectral/Loop/Objects_Biological_Tentacle_Circle_Ring_01_Spectral_Loop_Teal_20ft.webm`,
                                        radius_30ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Spectral/Loop/Objects_Biological_Tentacle_Circle_Ring_01_Spectral_Loop_Teal_30ft.webm`,
                                    },
                                    white: {
                                        radius_10ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Spectral/Loop/Objects_Biological_Tentacle_Circle_Ring_01_Spectral_Loop_White_10ft.webm`,
                                        radius_20ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Spectral/Loop/Objects_Biological_Tentacle_Circle_Ring_01_Spectral_Loop_White_20ft.webm`,
                                        radius_30ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Spectral/Loop/Objects_Biological_Tentacle_Circle_Ring_01_Spectral_Loop_White_30ft.webm`,
                                    },
                                },
                                one_shot: {
                                    blue: {
                                        radius_10ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Spectral/OneShot/Objects_Biological_Tentacle_Circle_Ring_01_Spectral_OneShot_Blue_10ft.webm`,
                                        radius_20ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Spectral/OneShot/Objects_Biological_Tentacle_Circle_Ring_01_Spectral_OneShot_Blue_20ft.webm`,
                                        radius_30ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Spectral/OneShot/Objects_Biological_Tentacle_Circle_Ring_01_Spectral_OneShot_Blue_30ft.webm`,
                                    },
                                    teal: {
                                        radius_10ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Spectral/OneShot/Objects_Biological_Tentacle_Circle_Ring_01_Spectral_OneShot_Teal_10ft.webm`,
                                        radius_20ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Spectral/OneShot/Objects_Biological_Tentacle_Circle_Ring_01_Spectral_OneShot_Teal_20ft.webm`,
                                        radius_30ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Spectral/OneShot/Objects_Biological_Tentacle_Circle_Ring_01_Spectral_OneShot_Teal_30ft.webm`,
                                    },
                                    white: {
                                        radius_10ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Spectral/OneShot/Objects_Biological_Tentacle_Circle_Ring_01_Spectral_OneShot_White_10ft.webm`,
                                        radius_20ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Spectral/OneShot/Objects_Biological_Tentacle_Circle_Ring_01_Spectral_OneShot_White_20ft.webm`,
                                        radius_30ft: `${path}/Objects/Biological/Tentacle/Circle/Ring/01/Spectral/OneShot/Objects_Biological_Tentacle_Circle_Ring_01_Spectral_OneShot_White_30ft.webm`,
                                    },
                                },
                            },
                        },
                    },
                },
                cone: {
                    thin: {
                        '01': {
                            _template: 'cone',
                            physical: {
                                orange: {
                                    '15ft': `${path}/Objects/Biological/Tentacle/Cone/Thin/01/Physical/Objects_Biological_Tentacle_Cone_Thin_01_Physical_Orange_15ft.webm`,
                                    '30ft': `${path}/Objects/Biological/Tentacle/Cone/Thin/01/Physical/Objects_Biological_Tentacle_Cone_Thin_01_Physical_Orange_30ft.webm`,
                                    '60ft': `${path}/Objects/Biological/Tentacle/Cone/Thin/01/Physical/Objects_Biological_Tentacle_Cone_Thin_01_Physical_Orange_60ft.webm`,
                                    '90ft': `${path}/Objects/Biological/Tentacle/Cone/Thin/01/Physical/Objects_Biological_Tentacle_Cone_Thin_01_Physical_Orange_90ft.webm`,
                                },
                                pink: {
                                    '15ft': `${path}/Objects/Biological/Tentacle/Cone/Thin/01/Physical/Objects_Biological_Tentacle_Cone_Thin_01_Physical_Pink_15ft.webm`,
                                    '30ft': `${path}/Objects/Biological/Tentacle/Cone/Thin/01/Physical/Objects_Biological_Tentacle_Cone_Thin_01_Physical_Pink_30ft.webm`,
                                    '60ft': `${path}/Objects/Biological/Tentacle/Cone/Thin/01/Physical/Objects_Biological_Tentacle_Cone_Thin_01_Physical_Pink_60ft.webm`,
                                    '90ft': `${path}/Objects/Biological/Tentacle/Cone/Thin/01/Physical/Objects_Biological_Tentacle_Cone_Thin_01_Physical_Pink_90ft.webm`,
                                },
                                purple: {
                                    '15ft': `${path}/Objects/Biological/Tentacle/Cone/Thin/01/Physical/Objects_Biological_Tentacle_Cone_Thin_01_Physical_Purple_15ft.webm`,
                                    '30ft': `${path}/Objects/Biological/Tentacle/Cone/Thin/01/Physical/Objects_Biological_Tentacle_Cone_Thin_01_Physical_Purple_30ft.webm`,
                                    '60ft': `${path}/Objects/Biological/Tentacle/Cone/Thin/01/Physical/Objects_Biological_Tentacle_Cone_Thin_01_Physical_Purple_60ft.webm`,
                                    '90ft': `${path}/Objects/Biological/Tentacle/Cone/Thin/01/Physical/Objects_Biological_Tentacle_Cone_Thin_01_Physical_Purple_90ft.webm`,
                                },
                            },
                            shadow: {
                                black: {
                                    '15ft': `${path}/Objects/Biological/Tentacle/Cone/Thin/01/Shadow/Objects_Biological_Tentacle_Cone_Thin_01_Shadow_Black_15ft.webm`,
                                    '30ft': `${path}/Objects/Biological/Tentacle/Cone/Thin/01/Shadow/Objects_Biological_Tentacle_Cone_Thin_01_Shadow_Black_30ft.webm`,
                                    '60ft': `${path}/Objects/Biological/Tentacle/Cone/Thin/01/Shadow/Objects_Biological_Tentacle_Cone_Thin_01_Shadow_Black_60ft.webm`,
                                    '90ft': `${path}/Objects/Biological/Tentacle/Cone/Thin/01/Shadow/Objects_Biological_Tentacle_Cone_Thin_01_Shadow_Black_90ft.webm`,
                                },
                            },
                            spectral: {
                                blue: {
                                    '15ft': `${path}/Objects/Biological/Tentacle/Cone/Thin/01/Spectral/Objects_Biological_Tentacle_Cone_Thin_01_Spectral_Blue_15ft.webm`,
                                    '30ft': `${path}/Objects/Biological/Tentacle/Cone/Thin/01/Spectral/Objects_Biological_Tentacle_Cone_Thin_01_Spectral_Blue_30ft.webm`,
                                    '60ft': `${path}/Objects/Biological/Tentacle/Cone/Thin/01/Spectral/Objects_Biological_Tentacle_Cone_Thin_01_Spectral_Blue_60ft.webm`,
                                    '90ft': `${path}/Objects/Biological/Tentacle/Cone/Thin/01/Spectral/Objects_Biological_Tentacle_Cone_Thin_01_Spectral_Blue_90ft.webm`,
                                },
                                teal: {
                                    '15ft': `${path}/Objects/Biological/Tentacle/Cone/Thin/01/Spectral/Objects_Biological_Tentacle_Cone_Thin_01_Spectral_Teal_15ft.webm`,
                                    '30ft': `${path}/Objects/Biological/Tentacle/Cone/Thin/01/Spectral/Objects_Biological_Tentacle_Cone_Thin_01_Spectral_Teal_30ft.webm`,
                                    '60ft': `${path}/Objects/Biological/Tentacle/Cone/Thin/01/Spectral/Objects_Biological_Tentacle_Cone_Thin_01_Spectral_Teal_60ft.webm`,
                                    '90ft': `${path}/Objects/Biological/Tentacle/Cone/Thin/01/Spectral/Objects_Biological_Tentacle_Cone_Thin_01_Spectral_Teal_90ft.webm`,
                                },
                                white: {
                                    '15ft': `${path}/Objects/Biological/Tentacle/Cone/Thin/01/Spectral/Objects_Biological_Tentacle_Cone_Thin_01_Spectral_White_15ft.webm`,
                                    '30ft': `${path}/Objects/Biological/Tentacle/Cone/Thin/01/Spectral/Objects_Biological_Tentacle_Cone_Thin_01_Spectral_White_30ft.webm`,
                                    '60ft': `${path}/Objects/Biological/Tentacle/Cone/Thin/01/Spectral/Objects_Biological_Tentacle_Cone_Thin_01_Spectral_White_60ft.webm`,
                                    '90ft': `${path}/Objects/Biological/Tentacle/Cone/Thin/01/Spectral/Objects_Biological_Tentacle_Cone_Thin_01_Spectral_White_90ft.webm`
                                },
                            },
                        },
                    },
                    wide: {
                        '01': {
                            _template: 'cone',
                            physical: {
                                orange: {
                                    '15ft': `${path}/Objects/Biological/Tentacle/Cone/Wide/01/Physical/Objects_Biological_Tentacle_Cone_Wide_01_Physical_Orange_15ft.webm`,
                                    '30ft': `${path}/Objects/Biological/Tentacle/Cone/Wide/01/Physical/Objects_Biological_Tentacle_Cone_Wide_01_Physical_Orange_30ft.webm`,
                                    '60ft': `${path}/Objects/Biological/Tentacle/Cone/Wide/01/Physical/Objects_Biological_Tentacle_Cone_Wide_01_Physical_Orange_60ft.webm`,
                                    '90ft': `${path}/Objects/Biological/Tentacle/Cone/Wide/01/Physical/Objects_Biological_Tentacle_Cone_Wide_01_Physical_Orange_90ft.webm`,
                                },
                                pink: {
                                    '15ft': `${path}/Objects/Biological/Tentacle/Cone/Wide/01/Physical/Objects_Biological_Tentacle_Cone_Wide_01_Physical_Pink_15ft.webm`,
                                    '30ft': `${path}/Objects/Biological/Tentacle/Cone/Wide/01/Physical/Objects_Biological_Tentacle_Cone_Wide_01_Physical_Pink_30ft.webm`,
                                    '60ft': `${path}/Objects/Biological/Tentacle/Cone/Wide/01/Physical/Objects_Biological_Tentacle_Cone_Wide_01_Physical_Pink_60ft.webm`,
                                    '90ft': `${path}/Objects/Biological/Tentacle/Cone/Wide/01/Physical/Objects_Biological_Tentacle_Cone_Wide_01_Physical_Pink_90ft.webm`,
                                },
                                purple: {
                                    '15ft': `${path}/Objects/Biological/Tentacle/Cone/Wide/01/Physical/Objects_Biological_Tentacle_Cone_Wide_01_Physical_Purple_15ft.webm`,
                                    '30ft': `${path}/Objects/Biological/Tentacle/Cone/Wide/01/Physical/Objects_Biological_Tentacle_Cone_Wide_01_Physical_Purple_30ft.webm`,
                                    '60ft': `${path}/Objects/Biological/Tentacle/Cone/Wide/01/Physical/Objects_Biological_Tentacle_Cone_Wide_01_Physical_Purple_60ft.webm`,
                                    '90ft': `${path}/Objects/Biological/Tentacle/Cone/Wide/01/Physical/Objects_Biological_Tentacle_Cone_Wide_01_Physical_Purple_90ft.webm`,
                                },
                            },
                            shadow: {
                                black: {
                                    '15ft': `${path}/Objects/Biological/Tentacle/Cone/Wide/01/Shadow/Objects_Biological_Tentacle_Cone_Wide_01_Shadow_Black_15ft.webm`,
                                    '30ft': `${path}/Objects/Biological/Tentacle/Cone/Wide/01/Shadow/Objects_Biological_Tentacle_Cone_Wide_01_Shadow_Black_30ft.webm`,
                                    '60ft': `${path}/Objects/Biological/Tentacle/Cone/Wide/01/Shadow/Objects_Biological_Tentacle_Cone_Wide_01_Shadow_Black_60ft.webm`,
                                    '90ft': `${path}/Objects/Biological/Tentacle/Cone/Wide/01/Shadow/Objects_Biological_Tentacle_Cone_Wide_01_Shadow_Black_90ft.webm`,
                                },
                            },
                            spectral: {
                                blue: {
                                    '15ft': `${path}/Objects/Biological/Tentacle/Cone/Wide/01/Spectral/Objects_Biological_Tentacle_Cone_Wide_01_Spectral_Blue_15ft.webm`,
                                    '30ft': `${path}/Objects/Biological/Tentacle/Cone/Wide/01/Spectral/Objects_Biological_Tentacle_Cone_Wide_01_Spectral_Blue_30ft.webm`,
                                    '60ft': `${path}/Objects/Biological/Tentacle/Cone/Wide/01/Spectral/Objects_Biological_Tentacle_Cone_Wide_01_Spectral_Blue_60ft.webm`,
                                    '90ft': `${path}/Objects/Biological/Tentacle/Cone/Wide/01/Spectral/Objects_Biological_Tentacle_Cone_Wide_01_Spectral_Blue_90ft.webm`,
                                },
                                teal: {
                                    '15ft': `${path}/Objects/Biological/Tentacle/Cone/Wide/01/Spectral/Objects_Biological_Tentacle_Cone_Wide_01_Spectral_Teal_15ft.webm`,
                                    '30ft': `${path}/Objects/Biological/Tentacle/Cone/Wide/01/Spectral/Objects_Biological_Tentacle_Cone_Wide_01_Spectral_Teal_30ft.webm`,
                                    '60ft': `${path}/Objects/Biological/Tentacle/Cone/Wide/01/Spectral/Objects_Biological_Tentacle_Cone_Wide_01_Spectral_Teal_60ft.webm`,
                                    '90ft': `${path}/Objects/Biological/Tentacle/Cone/Wide/01/Spectral/Objects_Biological_Tentacle_Cone_Wide_01_Spectral_Teal_90ft.webm`,
                                },
                                white: {
                                    '15ft': `${path}/Objects/Biological/Tentacle/Cone/Wide/01/Spectral/Objects_Biological_Tentacle_Cone_Wide_01_Spectral_White_15ft.webm`,
                                    '30ft': `${path}/Objects/Biological/Tentacle/Cone/Wide/01/Spectral/Objects_Biological_Tentacle_Cone_Wide_01_Spectral_White_30ft.webm`,
                                    '60ft': `${path}/Objects/Biological/Tentacle/Cone/Wide/01/Spectral/Objects_Biological_Tentacle_Cone_Wide_01_Spectral_White_60ft.webm`,
                                    '90ft': `${path}/Objects/Biological/Tentacle/Cone/Wide/01/Spectral/Objects_Biological_Tentacle_Cone_Wide_01_Spectral_White_90ft.webm`,
                                },
                            },
                        },
                    },
                },
                ranged: {
                    '01': {
                        _template: 'ranged_01',
                        physical: {
                            normal: {
                                orange: {
                                    '05ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Physical/Objects_Biological_Tentacle_Ranged_01_Physical_Normal_Orange_05ft.webm`,
                                    '15ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Physical/Objects_Biological_Tentacle_Ranged_01_Physical_Normal_Orange_15ft.webm`,
                                    '30ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Physical/Objects_Biological_Tentacle_Ranged_01_Physical_Normal_Orange_30ft.webm`,
                                    '60ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Physical/Objects_Biological_Tentacle_Ranged_01_Physical_Normal_Orange_60ft.webm`,
                                    '90ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Physical/Objects_Biological_Tentacle_Ranged_01_Physical_Normal_Orange_90ft.webm`,
                                },
                                pink: {
                                    '05ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Physical/Objects_Biological_Tentacle_Ranged_01_Physical_Normal_Pink_05ft.webm`,
                                    '15ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Physical/Objects_Biological_Tentacle_Ranged_01_Physical_Normal_Pink_15ft.webm`,
                                    '30ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Physical/Objects_Biological_Tentacle_Ranged_01_Physical_Normal_Pink_30ft.webm`,
                                    '60ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Physical/Objects_Biological_Tentacle_Ranged_01_Physical_Normal_Pink_60ft.webm`,
                                    '90ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Physical/Objects_Biological_Tentacle_Ranged_01_Physical_Normal_Pink_90ft.webm`,
                                },
                                purple: {
                                    '05ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Physical/Objects_Biological_Tentacle_Ranged_01_Physical_Normal_Purple_05ft.webm`,
                                    '15ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Physical/Objects_Biological_Tentacle_Ranged_01_Physical_Normal_Purple_15ft.webm`,
                                    '30ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Physical/Objects_Biological_Tentacle_Ranged_01_Physical_Normal_Purple_30ft.webm`,
                                    '60ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Physical/Objects_Biological_Tentacle_Ranged_01_Physical_Normal_Purple_60ft.webm`,
                                    '90ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Physical/Objects_Biological_Tentacle_Ranged_01_Physical_Normal_Purple_90ft.webm`,
                                },
                            },
                        },
                        shadow: {
                            normal: {
                                black: {
                                    '05ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Shadow/Objects_Biological_Tentacle_Ranged_01_Shadow_Normal_Black_05ft.webm`,
                                    '15ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Shadow/Objects_Biological_Tentacle_Ranged_01_Shadow_Normal_Black_15ft.webm`,
                                    '30ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Shadow/Objects_Biological_Tentacle_Ranged_01_Shadow_Normal_Black_30ft.webm`,
                                    '60ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Shadow/Objects_Biological_Tentacle_Ranged_01_Shadow_Normal_Black_60ft.webm`,
                                    '90ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Shadow/Objects_Biological_Tentacle_Ranged_01_Shadow_Normal_Black_90ft.webm`,
                                },
                            },
                        },
                        spectral: {
                            normal: {
                                blue: {
                                    '05ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Spectral/Objects_Biological_Tentacle_Ranged_01_Spectral_Normal_Blue_05ft.webm`,
                                    '15ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Spectral/Objects_Biological_Tentacle_Ranged_01_Spectral_Normal_Blue_15ft.webm`,
                                    '30ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Spectral/Objects_Biological_Tentacle_Ranged_01_Spectral_Normal_Blue_30ft.webm`,
                                    '60ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Spectral/Objects_Biological_Tentacle_Ranged_01_Spectral_Normal_Blue_60ft.webm`,
                                    '90ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Spectral/Objects_Biological_Tentacle_Ranged_01_Spectral_Normal_Blue_90ft.webm`,
                                },
                                teal: {
                                    '05ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Spectral/Objects_Biological_Tentacle_Ranged_01_Spectral_Normal_Teal_05ft.webm`,
                                    '15ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Spectral/Objects_Biological_Tentacle_Ranged_01_Spectral_Normal_Teal_15ft.webm`,
                                    '30ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Spectral/Objects_Biological_Tentacle_Ranged_01_Spectral_Normal_Teal_30ft.webm`,
                                    '60ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Spectral/Objects_Biological_Tentacle_Ranged_01_Spectral_Normal_Teal_60ft.webm`,
                                    '90ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Spectral/Objects_Biological_Tentacle_Ranged_01_Spectral_Normal_Teal_90ft.webm`,
                                },
                                white: {
                                    '05ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Spectral/Objects_Biological_Tentacle_Ranged_01_Spectral_Normal_White_05ft.webm`,
                                    '15ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Spectral/Objects_Biological_Tentacle_Ranged_01_Spectral_Normal_White_15ft.webm`,
                                    '30ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Spectral/Objects_Biological_Tentacle_Ranged_01_Spectral_Normal_White_30ft.webm`,
                                    '60ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Spectral/Objects_Biological_Tentacle_Ranged_01_Spectral_Normal_White_60ft.webm`,
                                    '90ft': `${path}/Objects/Biological/Tentacle/Ranged/01/Spectral/Objects_Biological_Tentacle_Ranged_01_Spectral_Normal_White_90ft.webm`,
                                },
                            },
                        },
                    },
                },
                token: {
                    '01': {
                        _markers: {
                            loop: { start: 2000, end: 2000 },
                            forcedEnd: 2000
                        },
                        physical: {
                            orange: `${path}/Objects/Biological/Tentacle/Token/01/Physical/Objects_Biological_Tentacle_Token_01_Physical_Orange.webm`,
                            pink: `${path}/Objects/Biological/Tentacle/Token/01/Physical/Objects_Biological_Tentacle_Token_01_Physical_Pink.webm`,
                            purple: `${path}/Objects/Biological/Tentacle/Token/01/Physical/Objects_Biological_Tentacle_Token_01_Physical_Purple.webm`,
                        },
                        shadow: {
                            black: `${path}/Objects/Biological/Tentacle/Token/01/Shadow/Objects_Biological_Tentacle_Token_01_Shadow_Black.webm`,
                        },
                        spectral: {
                            blue: `${path}/Objects/Biological/Tentacle/Token/01/Spectral/Objects_Biological_Tentacle_Token_01_Spectral_Blue.webm`,
                            teal: `${path}/Objects/Biological/Tentacle/Token/01/Spectral/Objects_Biological_Tentacle_Token_01_Spectral_Teal.webm`,
                            white: `${path}/Objects/Biological/Tentacle/Token/01/Spectral/Objects_Biological_Tentacle_Token_01_Spectral_White.webm`
                        },
                    },
                },
            },
        },
        chain: {
            attack: {
                '01': {
                    _template: 'rope_attack',
                    color: {
                        orange: `${path}/Objects/Chain/Attack/01/Objects_Chain_Attack_01_Color_Orange_Normal_01.webm`,
                        red: `${path}/Objects/Chain/Attack/01/Objects_Chain_Attack_01_Color_Red_Normal_01.webm`,
                        yellow: `${path}/Objects/Chain/Attack/01/Objects_Chain_Attack_01_Color_Yellow_Normal_01.webm`,
                    },
                    physical: {
                        gold: `${path}/Objects/Chain/Attack/01/Objects_Chain_Attack_01_Physical_Gold_Normal_01.webm`,
                        iron: `${path}/Objects/Chain/Attack/01/Objects_Chain_Attack_01_Physical_Iron_Normal_01.webm`,
                        black: `${path}/Objects/Chain/Attack/01/Objects_Chain_Attack_01_Physical_Black_Normal_01.webm`,
                    },
                },
            },
            ranged: {
                '01': {
                    _template: 'ranged_01',                    
                    color: {
                        orange: {
                            '05ft': `${path}/Objects/Chain/Ranged/01/Objects_Chain_Ranged_01_Color_Normal_Orange_05ft.webm`,
                            '15ft': `${path}/Objects/Chain/Ranged/01/Objects_Chain_Ranged_01_Color_Normal_Orange_15ft.webm`,
                            '30ft': `${path}/Objects/Chain/Ranged/01/Objects_Chain_Ranged_01_Color_Normal_Orange_30ft.webm`,
                            '60ft': `${path}/Objects/Chain/Ranged/01/Objects_Chain_Ranged_01_Color_Normal_Orange_60ft.webm`,
                            '90ft': `${path}/Objects/Chain/Ranged/01/Objects_Chain_Ranged_01_Color_Normal_Orange_90ft.webm`,
                        },
                        red: {
                            '05ft': `${path}/Objects/Chain/Ranged/01/Objects_Chain_Ranged_01_Color_Normal_Red_05ft.webm`,
                            '15ft': `${path}/Objects/Chain/Ranged/01/Objects_Chain_Ranged_01_Color_Normal_Red_15ft.webm`,
                            '30ft': `${path}/Objects/Chain/Ranged/01/Objects_Chain_Ranged_01_Color_Normal_Red_30ft.webm`,
                            '60ft': `${path}/Objects/Chain/Ranged/01/Objects_Chain_Ranged_01_Color_Normal_Red_60ft.webm`,
                            '90ft': `${path}/Objects/Chain/Ranged/01/Objects_Chain_Ranged_01_Color_Normal_Red_90ft.webm`,
                        },
                        yellow: {
                            '05ft': `${path}/Objects/Chain/Ranged/01/Objects_Chain_Ranged_01_Color_Normal_Yellow_05ft.webm`,
                            '15ft': `${path}/Objects/Chain/Ranged/01/Objects_Chain_Ranged_01_Color_Normal_Yellow_15ft.webm`,
                            '30ft': `${path}/Objects/Chain/Ranged/01/Objects_Chain_Ranged_01_Color_Normal_Yellow_30ft.webm`,
                            '60ft': `${path}/Objects/Chain/Ranged/01/Objects_Chain_Ranged_01_Color_Normal_Yellow_60ft.webm`,
                            '90ft': `${path}/Objects/Chain/Ranged/01/Objects_Chain_Ranged_01_Color_Normal_Yellow_90ft.webm`,
                        },
                    },
                    physical: {
                        gold: {
                            '05ft': `${path}/Objects/Chain/Ranged/01/Objects_Chain_Ranged_01_Physical_Normal_Gold_05ft.webm`,
                            '15ft': `${path}/Objects/Chain/Ranged/01/Objects_Chain_Ranged_01_Physical_Normal_Gold_15ft.webm`,
                            '30ft': `${path}/Objects/Chain/Ranged/01/Objects_Chain_Ranged_01_Physical_Normal_Gold_30ft.webm`,
                            '60ft': `${path}/Objects/Chain/Ranged/01/Objects_Chain_Ranged_01_Physical_Normal_Gold_60ft.webm`,
                            '90ft': `${path}/Objects/Chain/Ranged/01/Objects_Chain_Ranged_01_Physical_Normal_Gold_90ft.webm`,
                        },
                        iron: {
                            '05ft': `${path}/Objects/Chain/Ranged/01/Objects_Chain_Ranged_01_Physical_Normal_Iron_05ft.webm`,
                            '15ft': `${path}/Objects/Chain/Ranged/01/Objects_Chain_Ranged_01_Physical_Normal_Iron_15ft.webm`,
                            '30ft': `${path}/Objects/Chain/Ranged/01/Objects_Chain_Ranged_01_Physical_Normal_Iron_30ft.webm`,
                            '60ft': `${path}/Objects/Chain/Ranged/01/Objects_Chain_Ranged_01_Physical_Normal_Iron_60ft.webm`,
                            '90ft': `${path}/Objects/Chain/Ranged/01/Objects_Chain_Ranged_01_Physical_Normal_Iron_90ft.webm`,
                        },
                        black: {
                            '05ft': `${path}/Objects/Chain/Ranged/01/Objects_Chain_Ranged_01_Physical_Normal_Black_05ft.webm`,
                            '15ft': `${path}/Objects/Chain/Ranged/01/Objects_Chain_Ranged_01_Physical_Normal_Black_15ft.webm`,
                            '30ft': `${path}/Objects/Chain/Ranged/01/Objects_Chain_Ranged_01_Physical_Normal_Black_30ft.webm`,
                            '60ft': `${path}/Objects/Chain/Ranged/01/Objects_Chain_Ranged_01_Physical_Normal_Black_60ft.webm`,
                            '90ft': `${path}/Objects/Chain/Ranged/01/Objects_Chain_Ranged_01_Physical_Normal_Black_90ft.webm`,
                        },
                    },
                },
            },
            token: {
                '01': {
                    _markers: {
                        loop: { start: 1500, end: 2000 },
                        forcedEnd: 2000
                    },
                    color: {
                        orange: `${path}/Objects/Chain/Token/01/Objects_Chain_Token_01_Color_Orange.webm`,
                        red: `${path}/Objects/Chain/Token/01/Objects_Chain_Token_01_Color_Red.webm`,
                        yellow: `${path}/Objects/Chain/Token/01/Objects_Chain_Token_01_Color_Yellow.webm`,
                    },
                    physical: {
                        gold: `${path}/Objects/Chain/Token/01/Objects_Chain_Token_01_Physical_Gold.webm`,
                        iron: `${path}/Objects/Chain/Token/01/Objects_Chain_Token_01_Physical_Iron.webm`,
                        black: `${path}/Objects/Chain/Token/01/Objects_Chain_Token_01_Physical_Black.webm`,
                    },
                },
                '02': {
                    _markers: {
                        loop: { start: 1500, end: 2000 },
                        forcedEnd: 2000
                    },
                    color: {
                        orange: `${path}/Objects/Chain/Token/02/Objects_Chain_Token_02_Color_Orange.webm`,
                        red: `${path}/Objects/Chain/Token/02/Objects_Chain_Token_02_Color_Red.webm`,
                        yellow: `${path}/Objects/Chain/Token/02/Objects_Chain_Token_02_Color_Yellow.webm`,
                    },
                    physical: {
                        gold: `${path}/Objects/Chain/Token/02/Objects_Chain_Token_02_Physical_Gold.webm`,
                        iron: `${path}/Objects/Chain/Token/02/Objects_Chain_Token_02_Physical_Iron.webm`,
                        black: `${path}/Objects/Chain/Token/02/Objects_Chain_Token_02_Physical_Black.webm`,
                    },
                },
            },
        },
        crashing_weapon: {
            _markers: {
                loop: { start: 1000, end: 4000 }    
            },
            sword: {
                yellow: {
                    '01': `${path}/Objects/Crashing_Weapon/Sword/Crashing_Weapon_Sword_01_Yellow.webm`,
                    '02': `${path}/Objects/Crashing_Weapon/Sword/Crashing_Weapon_Sword_02_Yellow.webm`,
                },
            },
        },
        grappling_hook: {
            attack: {
                '01': {
                    _template: 'rope_attack',
                    color: {
                        red: `${path}/Objects/Grappling_Hook/Attack/01/Objects_Grappling_Hook_Attack_01_Color_Red_Normal_01.webm`,
                        yellow: `${path}/Objects/Grappling_Hook/Attack/01/Objects_Grappling_Hook_Attack_01_Color_Yellow_Normal_01.webm`,
                        lightblue: `${path}/Objects/Grappling_Hook/Attack/01/Objects_Grappling_Hook_Attack_01_Color_Lightblue_Normal_01.webm`,
                    },
                    physical: {
                        gold: `${path}/Objects/Grappling_Hook/Attack/01/Objects_Grappling_Hook_Attack_01_Physical_Gold_Normal_01.webm`,
                        red: `${path}/Objects/Grappling_Hook/Attack/01/Objects_Grappling_Hook_Attack_01_Physical_Red_Normal_01.webm`,
                        yellow: `${path}/Objects/Grappling_Hook/Attack/01/Objects_Grappling_Hook_Attack_01_Physical_Yellow_Normal_01.webm`,
                    },
                },
            },
            ranged: {
                '01': {
                    _template: 'ranged_01',                    
                    color: {
                        latch: {
                            _markers: {
                                loop: { start: 1500, end: 1500 },
                                forcedEnd: 1500
                            },
                            red: {
                                '05ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Color_Latch_Red_05ft.webm`,
                                '15ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Color_Latch_Red_15ft.webm`,
                                '30ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Color_Latch_Red_30ft.webm`,
                                '60ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Color_Latch_Red_60ft.webm`,
                                '90ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Color_Latch_Red_90ft.webm`,
                            },
                            yellow: {
                                '05ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Color_Latch_Yellow_05ft.webm`,
                                '15ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Color_Latch_Yellow_15ft.webm`,
                                '30ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Color_Latch_Yellow_30ft.webm`,
                                '60ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Color_Latch_Yellow_60ft.webm`,
                                '90ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Color_Latch_Yellow_90ft.webm`,
                            },
                            lightblue: {
                                '05ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Color_Latch_Lightblue_05ft.webm`,
                                '15ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Color_Latch_Lightblue_15ft.webm`,
                                '30ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Color_Latch_Lightblue_30ft.webm`,
                                '60ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Color_Latch_Lightblue_60ft.webm`,
                                '90ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Color_Latch_Lightblue_90ft.webm`,
                            },
                        },
                        normal: {
                            red: {
                                '05ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Color_Normal_Red_05ft.webm`,
                                '15ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Color_Normal_Red_15ft.webm`,
                                '30ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Color_Normal_Red_30ft.webm`,
                                '60ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Color_Normal_Red_60ft.webm`,
                                '90ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Color_Normal_Red_90ft.webm`,
                            },
                            yellow: {
                                '05ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Color_Normal_Yellow_05ft.webm`,
                                '15ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Color_Normal_Yellow_15ft.webm`,
                                '30ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Color_Normal_Yellow_30ft.webm`,
                                '60ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Color_Normal_Yellow_60ft.webm`,
                                '90ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Color_Normal_Yellow_90ft.webm`,
                            },
                            lightblue: {
                                '05ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Color_Normal_Lightblue_05ft.webm`,
                                '15ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Color_Normal_Lightblue_15ft.webm`,
                                '30ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Color_Normal_Lightblue_30ft.webm`,
                                '60ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Color_Normal_Lightblue_60ft.webm`,
                                '90ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Color_Normal_Lightblue_90ft.webm`,
                            },
                        },
                    },
                    physical: {
                        latch: {
                            _markers: {
                                loop: { start: 1500, end: 1500 },
                                forcedEnd: 1500
                            },
                            gold: {
                                '05ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Physical_Latch_Gold_05ft.webm`,
                                '15ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Physical_Latch_Gold_15ft.webm`,
                                '30ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Physical_Latch_Gold_30ft.webm`,
                                '60ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Physical_Latch_Gold_60ft.webm`,
                                '90ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Physical_Latch_Gold_90ft.webm`,
                            },
                            red: {
                                '05ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Physical_Latch_Red_05ft.webm`,
                                '15ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Physical_Latch_Red_15ft.webm`,
                                '30ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Physical_Latch_Red_30ft.webm`,
                                '60ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Physical_Latch_Red_60ft.webm`,
                                '90ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Physical_Latch_Red_90ft.webm`,
                            },
                            yellow: {
                                '05ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Physical_Latch_Yellow_05ft.webm`,
                                '15ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Physical_Latch_Yellow_15ft.webm`,
                                '30ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Physical_Latch_Yellow_30ft.webm`,
                                '60ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Physical_Latch_Yellow_60ft.webm`,
                                '90ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Physical_Latch_Yellow_90ft.webm`,
                            },
                        },
                        normal: {
                            gold: {
                                '05ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Physical_Normal_Gold_05ft.webm`,
                                '15ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Physical_Normal_Gold_15ft.webm`,
                                '30ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Physical_Normal_Gold_30ft.webm`,
                                '60ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Physical_Normal_Gold_60ft.webm`,
                                '90ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Physical_Normal_Gold_90ft.webm`,
                            },
                            red: {
                                '05ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Physical_Normal_Red_05ft.webm`,
                                '15ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Physical_Normal_Red_15ft.webm`,
                                '30ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Physical_Normal_Red_30ft.webm`,
                                '60ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Physical_Normal_Red_60ft.webm`,
                                '90ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Physical_Normal_Red_90ft.webm`,
                            },
                            yellow: {
                                '05ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Physical_Normal_Yellow_05ft.webm`,
                                '15ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Physical_Normal_Yellow_15ft.webm`,
                                '30ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Physical_Normal_Yellow_30ft.webm`,
                                '60ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Physical_Normal_Yellow_60ft.webm`,
                                '90ft': `${path}/Objects/Grappling_Hook/Ranged/01/Objects_Grappling_Hook_Ranged_01_Physical_Normal_Yellow_90ft.webm`,
                            },
                        },
                    },
                },
            },
        },
        meat_hook: {
            attack: {
                '01': {
                    _template: 'rope_attack',
                    color: {
                        green: `${path}/Objects/Meat_Hook/Attack/01/Objects_Meat_Hook_Attack_01_Color_Green_Normal_01.webm`,
                        red: `${path}/Objects/Meat_Hook/Attack/01/Objects_Meat_Hook_Attack_01_Color_Red_Normal_01.webm`,
                        teal: `${path}/Objects/Meat_Hook/Attack/01/Objects_Meat_Hook_Attack_01_Color_Teal_Normal_01.webm`,
                    },
                    physical: {
                        gold: `${path}/Objects/Meat_Hook/Attack/01/Objects_Meat_Hook_Attack_01_Physical_Gold_Normal_01.webm`,
                        iron: `${path}/Objects/Meat_Hook/Attack/01/Objects_Meat_Hook_Attack_01_Physical_Iron_Normal_01.webm`,
                        black: `${path}/Objects/Meat_Hook/Attack/01/Objects_Meat_Hook_Attack_01_Physical_Black_Normal_01.webm`,
                    },
                },
            },
            ranged: {
                '01': {
                    _template: 'ranged_01',
                    color: {
                        latch: {
                            _markers: {
                                loop: { start: 1500, end: 1500 },
                                forcedEnd: 1500
                            },
                            green: {
                                '05ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Color_Latch_Green_05ft.webm`,
                                '15ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Color_Latch_Green_15ft.webm`,
                                '30ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Color_Latch_Green_30ft.webm`,
                                '60ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Color_Latch_Green_60ft.webm`,
                                '90ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Color_Latch_Green_90ft.webm`,
                            },
                            red: {
                                '05ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Color_Latch_Red_05ft.webm`,
                                '15ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Color_Latch_Red_15ft.webm`,
                                '30ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Color_Latch_Red_30ft.webm`,
                                '60ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Color_Latch_Red_60ft.webm`,
                                '90ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Color_Latch_Red_90ft.webm`,
                            },
                            teal: {
                                '05ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Color_Latch_Teal_05ft.webm`,
                                '15ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Color_Latch_Teal_15ft.webm`,
                                '30ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Color_Latch_Teal_30ft.webm`,
                                '60ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Color_Latch_Teal_60ft.webm`,
                                '90ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Color_Latch_Teal_90ft.webm`,
                            },
                        },
                        normal: {
                            green: {
                                '05ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Color_Normal_Green_05ft.webm`,
                                '15ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Color_Normal_Green_15ft.webm`,
                                '30ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Color_Normal_Green_30ft.webm`,
                                '60ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Color_Normal_Green_60ft.webm`,
                                '90ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Color_Normal_Green_90ft.webm`,
                            },
                            red: {
                                '05ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Color_Normal_Red_05ft.webm`,
                                '15ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Color_Normal_Red_15ft.webm`,
                                '30ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Color_Normal_Red_30ft.webm`,
                                '60ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Color_Normal_Red_60ft.webm`,
                                '90ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Color_Normal_Red_90ft.webm`,
                            },
                            teal: {
                                '05ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Color_Normal_Teal_05ft.webm`,
                                '15ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Color_Normal_Teal_15ft.webm`,
                                '30ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Color_Normal_Teal_30ft.webm`,
                                '60ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Color_Normal_Teal_60ft.webm`,
                                '90ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Color_Normal_Teal_90ft.webm`,
                            },
                        },
                    },
                    physical: {
                        latch: {
                            _markers: {
                                loop: { start: 1500, end: 1500 },
                                forcedEnd: 1500
                            },                            
                            gold: {
                                '05ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Physical_Latch_Gold_05ft.webm`,
                                '15ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Physical_Latch_Gold_15ft.webm`,
                                '30ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Physical_Latch_Gold_30ft.webm`,
                                '60ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Physical_Latch_Gold_60ft.webm`,
                                '90ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Physical_Latch_Gold_90ft.webm`,
                            },
                            iron: {
                                '05ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Physical_Latch_Iron_05ft.webm`,
                                '15ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Physical_Latch_Iron_15ft.webm`,
                                '30ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Physical_Latch_Iron_30ft.webm`,
                                '60ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Physical_Latch_Iron_60ft.webm`,
                                '90ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Physical_Latch_Iron_90ft.webm`,
                            },
                            black: {
                                '05ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Physical_Latch_Black_05ft.webm`,
                                '15ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Physical_Latch_Black_15ft.webm`,
                                '30ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Physical_Latch_Black_30ft.webm`,
                                '60ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Physical_Latch_Black_60ft.webm`,
                                '90ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Physical_Latch_Black_90ft.webm`,
                            },
                        },
                        normal: {
                            gold: {
                                '05ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Physical_Normal_Gold_05ft.webm`,
                                '15ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Physical_Normal_Gold_15ft.webm`,
                                '30ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Physical_Normal_Gold_30ft.webm`,
                                '60ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Physical_Normal_Gold_60ft.webm`,
                                '90ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Physical_Normal_Gold_90ft.webm`,
                            },
                            iron: {
                                '05ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Physical_Normal_Iron_05ft.webm`,
                                '15ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Physical_Normal_Iron_15ft.webm`,
                                '30ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Physical_Normal_Iron_30ft.webm`,
                                '60ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Physical_Normal_Iron_60ft.webm`,
                                '90ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Physical_Normal_Iron_90ft.webm`,
                            },
                            black: {
                                '05ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Physical_Normal_Black_05ft.webm`,
                                '15ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Physical_Normal_Black_15ft.webm`,
                                '30ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Physical_Normal_Black_30ft.webm`,
                                '60ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Physical_Normal_Black_60ft.webm`,
                                '90ft': `${path}/Objects/Meat_Hook/Ranged/01/Objects_Meat_Hook_Ranged_01_Physical_Normal_Black_90ft.webm`,
                            },
                        },
                    },
                },
            },
        },
        rope: {
            attack: {
                '01': {
                    _template: 'rope_attack',
                    color: {
                        red: `${path}/Objects/Rope/Attack/01/Objects_Rope_Attack_01_Color_Red_Normal_01.webm`,
                        yellow: `${path}/Objects/Rope/Attack/01/Objects_Rope_Attack_01_Color_Yellow_Normal_01.webm`,
                        lightblue: `${path}/Objects/Rope/Attack/01/Objects_Rope_Attack_01_Color_Lightblue_Normal_01.webm`,
                    },
                    physical: {
                        gold: `${path}/Objects/Rope/Attack/01/Objects_Rope_Attack_01_Physical_Gold_Normal_01.webm`,
                        red: `${path}/Objects/Rope/Attack/01/Objects_Rope_Attack_01_Physical_Red_Normal_01.webm`,
                        yellow: `${path}/Objects/Rope/Attack/01/Objects_Rope_Attack_01_Physical_Yellow_Normal_01.webm`,
                    },
                },
            },
            ranged: {
                _template: 'ranged_01',
                '01': {
                    color: {
                        red: {
                            '05ft': `${path}/Objects/Rope/Ranged/01/Objects_Rope_Ranged_01_Color_Normal_Red_05ft.webm`,
                            '15ft': `${path}/Objects/Rope/Ranged/01/Objects_Rope_Ranged_01_Color_Normal_Red_15ft.webm`,
                            '30ft': `${path}/Objects/Rope/Ranged/01/Objects_Rope_Ranged_01_Color_Normal_Red_30ft.webm`,
                            '60ft': `${path}/Objects/Rope/Ranged/01/Objects_Rope_Ranged_01_Color_Normal_Red_60ft.webm`,
                            '90ft': `${path}/Objects/Rope/Ranged/01/Objects_Rope_Ranged_01_Color_Normal_Red_90ft.webm`,
                        },
                        yellow: {
                            '05ft': `${path}/Objects/Rope/Ranged/01/Objects_Rope_Ranged_01_Color_Normal_Yellow_05ft.webm`,
                            '15ft': `${path}/Objects/Rope/Ranged/01/Objects_Rope_Ranged_01_Color_Normal_Yellow_15ft.webm`,
                            '30ft': `${path}/Objects/Rope/Ranged/01/Objects_Rope_Ranged_01_Color_Normal_Yellow_30ft.webm`,
                            '60ft': `${path}/Objects/Rope/Ranged/01/Objects_Rope_Ranged_01_Color_Normal_Yellow_60ft.webm`,
                            '90ft': `${path}/Objects/Rope/Ranged/01/Objects_Rope_Ranged_01_Color_Normal_Yellow_90ft.webm`,
                        },
                        lightblue: {
                            '05ft': `${path}/Objects/Rope/Ranged/01/Objects_Rope_Ranged_01_Color_Normal_Lightblue_05ft.webm`,
                            '15ft': `${path}/Objects/Rope/Ranged/01/Objects_Rope_Ranged_01_Color_Normal_Lightblue_15ft.webm`,
                            '30ft': `${path}/Objects/Rope/Ranged/01/Objects_Rope_Ranged_01_Color_Normal_Lightblue_30ft.webm`,
                            '60ft': `${path}/Objects/Rope/Ranged/01/Objects_Rope_Ranged_01_Color_Normal_Lightblue_60ft.webm`,
                            '90ft': `${path}/Objects/Rope/Ranged/01/Objects_Rope_Ranged_01_Color_Normal_Lightblue_90ft.webm`,
                        },
                    },
                    physical: {
                        gold: {
                            '05ft': `${path}/Objects/Rope/Ranged/01/Objects_Rope_Ranged_01_Physical_Normal_Gold_05ft.webm`,
                            '15ft': `${path}/Objects/Rope/Ranged/01/Objects_Rope_Ranged_01_Physical_Normal_Gold_15ft.webm`,
                            '30ft': `${path}/Objects/Rope/Ranged/01/Objects_Rope_Ranged_01_Physical_Normal_Gold_30ft.webm`,
                            '60ft': `${path}/Objects/Rope/Ranged/01/Objects_Rope_Ranged_01_Physical_Normal_Gold_60ft.webm`,
                            '90ft': `${path}/Objects/Rope/Ranged/01/Objects_Rope_Ranged_01_Physical_Normal_Gold_90ft.webm`,
                        },
                        red: {
                            '05ft': `${path}/Objects/Rope/Ranged/01/Objects_Rope_Ranged_01_Physical_Normal_Red_05ft.webm`,
                            '15ft': `${path}/Objects/Rope/Ranged/01/Objects_Rope_Ranged_01_Physical_Normal_Red_15ft.webm`,
                            '30ft': `${path}/Objects/Rope/Ranged/01/Objects_Rope_Ranged_01_Physical_Normal_Red_30ft.webm`,
                            '60ft': `${path}/Objects/Rope/Ranged/01/Objects_Rope_Ranged_01_Physical_Normal_Red_60ft.webm`,
                            '90ft': `${path}/Objects/Rope/Ranged/01/Objects_Rope_Ranged_01_Physical_Normal_Red_90ft.webm`,
                        },
                        yellow: {
                            '05ft': `${path}/Objects/Rope/Ranged/01/Objects_Rope_Ranged_01_Physical_Normal_Yellow_05ft.webm`,
                            '15ft': `${path}/Objects/Rope/Ranged/01/Objects_Rope_Ranged_01_Physical_Normal_Yellow_15ft.webm`,
                            '30ft': `${path}/Objects/Rope/Ranged/01/Objects_Rope_Ranged_01_Physical_Normal_Yellow_30ft.webm`,
                            '60ft': `${path}/Objects/Rope/Ranged/01/Objects_Rope_Ranged_01_Physical_Normal_Yellow_60ft.webm`,
                            '90ft': `${path}/Objects/Rope/Ranged/01/Objects_Rope_Ranged_01_Physical_Normal_Yellow_90ft.webm`,
                        },
                    },
                },
            },
            token: {
                '01': {
                    _markers: {
                        loop: { start: 1500, end: 2000 },
                        forcedEnd: 2000
                    },                    
                    color: {
                        red: `${path}/Objects/Rope/Token/01/Objects_Rope_Token_01_Color_Red.webm`,
                        yellow: `${path}/Objects/Rope/Token/01/Objects_Rope_Token_01_Color_Yellow.webm`,
                        lightblue: `${path}/Objects/Rope/Token/01/Objects_Rope_Token_01_Color_Lightblue.webm`,
                    },
                    physical: {
                        gold: `${path}/Objects/Rope/Token/01/Objects_Rope_Token_01_Physical_Gold.webm`,
                        red: `${path}/Objects/Rope/Token/01/Objects_Rope_Token_01_Physical_Red.webm`,
                        yellow: `${path}/Objects/Rope/Token/01/Objects_Rope_Token_01_Physical_Yellow.webm`,
                    },
                },
                '02': {
                    _markers: {
                        loop: { start: 1500, end: 2000 },
                        forcedEnd: 2000
                    },                    
                    color: {
                        red: `${path}/Objects/Rope/Token/02/Objects_Rope_Token_02_Color_Red.webm`,
                        yellow: `${path}/Objects/Rope/Token/02/Objects_Rope_Token_02_Color_Yellow.webm`,
                        lightblue: `${path}/Objects/Rope/Token/02/Objects_Rope_Token_02_Color_Lightblue.webm`,
                    },
                    physical: {
                        gold: `${path}/Objects/Rope/Token/02/Objects_Rope_Token_02_Physical_Gold.webm`,
                        red: `${path}/Objects/Rope/Token/02/Objects_Rope_Token_02_Physical_Red.webm`,
                        yellow: `${path}/Objects/Rope/Token/02/Objects_Rope_Token_02_Physical_Yellow.webm`,
                    },
                },
            },
        },
        spiked_chain: {
            attack: {
                '01': {
                    _template: 'rope_attack',
                    color: {
                        orange: `${path}/Objects/Spiked_Chain/Attack/01/Objects_Spiked_Chain_Attack_01_Color_Orange_Normal_01.webm`,
                        red: `${path}/Objects/Spiked_Chain/Attack/01/Objects_Spiked_Chain_Attack_01_Color_Red_Normal_01.webm`,
                        yellow: `${path}/Objects/Spiked_Chain/Attack/01/Objects_Spiked_Chain_Attack_01_Color_Yellow_Normal_01.webm`,
                    },
                    physical: {
                        gold: `${path}/Objects/Spiked_Chain/Attack/01/Objects_Spiked_Chain_Attack_01_Physical_Gold_Normal_01.webm`,
                        iron: `${path}/Objects/Spiked_Chain/Attack/01/Objects_Spiked_Chain_Attack_01_Physical_Iron_Normal_01.webm`,
                        black: `${path}/Objects/Spiked_Chain/Attack/01/Objects_Spiked_Chain_Attack_01_Physical_Black_Normal_01.webm`,
                    },
                },
            },
            ranged: {
                _template: 'ranged_01',
                '01': {
                    color: {
                        latch: {
                            _markers: {
                                loop: { start: 1500, end: 1500 },
                                forcedEnd: 1500
                            },                            
                            orange: {
                                '05ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Color_Latch_Orange_05ft.webm`,
                                '15ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Color_Latch_Orange_15ft.webm`,
                                '30ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Color_Latch_Orange_30ft.webm`,
                                '60ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Color_Latch_Orange_60ft.webm`,
                                '90ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Color_Latch_Orange_90ft.webm`,
                            },
                            red: {
                                '05ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Color_Latch_Red_05ft.webm`,
                                '15ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Color_Latch_Red_15ft.webm`,
                                '30ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Color_Latch_Red_30ft.webm`,
                                '60ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Color_Latch_Red_60ft.webm`,
                                '90ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Color_Latch_Red_90ft.webm`,
                            },
                            yellow: {
                                '05ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Color_Latch_Yellow_05ft.webm`,
                                '15ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Color_Latch_Yellow_15ft.webm`,
                                '30ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Color_Latch_Yellow_30ft.webm`,
                                '60ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Color_Latch_Yellow_60ft.webm`,
                                '90ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Color_Latch_Yellow_90ft.webm`,
                            },
                        },
                        normal: {
                            orange: {
                                '05ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Color_Normal_Orange_05ft.webm`,
                                '15ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Color_Normal_Orange_15ft.webm`,
                                '30ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Color_Normal_Orange_30ft.webm`,
                                '60ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Color_Normal_Orange_60ft.webm`,
                                '90ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Color_Normal_Orange_90ft.webm`,
                            },
                            red: {
                                '05ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Color_Normal_Red_05ft.webm`,
                                '15ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Color_Normal_Red_15ft.webm`,
                                '30ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Color_Normal_Red_30ft.webm`,
                                '60ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Color_Normal_Red_60ft.webm`,
                                '90ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Color_Normal_Red_90ft.webm`,
                            },
                            yellow: {
                                '05ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Color_Normal_Yellow_05ft.webm`,
                                '15ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Color_Normal_Yellow_15ft.webm`,
                                '30ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Color_Normal_Yellow_30ft.webm`,
                                '60ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Color_Normal_Yellow_60ft.webm`,
                                '90ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Color_Normal_Yellow_90ft.webm`,
                            },
                        },
                    },
                    physical: {
                        latch: {
                            _markers: {
                                loop: { start: 1500, end: 1500 },
                                forcedEnd: 1500
                            },                            
                            gold: {
                                '05ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Physical_Latch_Gold_05ft.webm`,
                                '15ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Physical_Latch_Gold_15ft.webm`,
                                '30ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Physical_Latch_Gold_30ft.webm`,
                                '60ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Physical_Latch_Gold_60ft.webm`,
                                '90ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Physical_Latch_Gold_90ft.webm`,
                            },
                            iron: {
                                '05ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Physical_Latch_Iron_05ft.webm`,
                                '15ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Physical_Latch_Iron_15ft.webm`,
                                '30ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Physical_Latch_Iron_30ft.webm`,
                                '60ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Physical_Latch_Iron_60ft.webm`,
                                '90ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Physical_Latch_Iron_90ft.webm`,
                            },
                            black: {
                                '05ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Physical_Latch_Black_05ft.webm`,
                                '15ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Physical_Latch_Black_15ft.webm`,
                                '30ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Physical_Latch_Black_30ft.webm`,
                                '60ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Physical_Latch_Black_60ft.webm`,
                                '90ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Physical_Latch_Black_90ft.webm`,
                            },
                        },
                        normal: {
                            gold: {
                                '05ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Physical_Normal_Gold_05ft.webm`,
                                '15ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Physical_Normal_Gold_15ft.webm`,
                                '30ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Physical_Normal_Gold_30ft.webm`,
                                '60ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Physical_Normal_Gold_60ft.webm`,
                                '90ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Physical_Normal_Gold_90ft.webm`,
                            },
                            iron: {
                                '05ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Physical_Normal_Iron_05ft.webm`,
                                '15ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Physical_Normal_Iron_15ft.webm`,
                                '30ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Physical_Normal_Iron_30ft.webm`,
                                '60ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Physical_Normal_Iron_60ft.webm`,
                                '90ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Physical_Normal_Iron_90ft.webm`,
                            },
                            black: {
                                '05ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Physical_Normal_Black_05ft.webm`,
                                '15ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Physical_Normal_Black_15ft.webm`,
                                '30ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Physical_Normal_Black_30ft.webm`,
                                '60ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Physical_Normal_Black_60ft.webm`,
                                '90ft': `${path}/Objects/Spiked_Chain/Ranged/01/Objects_Spiked_Chain_Ranged_01_Physical_Normal_Black_90ft.webm`,
                            },
                        },
                    },
                },
            },
            token: {
                '01': {
                    _markers: {
                        loop: { start: 1500, end: 2000 },
                        forcedEnd: 2000
                    },                    
                    color: {
                        orange: `${path}/Objects/Spiked_Chain/Token/01/Objects_Spiked_Chain_Token_01_Color_Orange.webm`,
                        red: `${path}/Objects/Spiked_Chain/Token/01/Objects_Spiked_Chain_Token_01_Color_Red.webm`,
                        yellow: `${path}/Objects/Spiked_Chain/Token/01/Objects_Spiked_Chain_Token_01_Color_Yellow.webm`,
                    },
                    physical: {
                        gold: `${path}/Objects/Spiked_Chain/Token/01/Objects_Spiked_Chain_Token_01_Physical_Gold.webm`,
                        iron: `${path}/Objects/Spiked_Chain/Token/01/Objects_Spiked_Chain_Token_01_Physical_Iron.webm`,
                        black: `${path}/Objects/Spiked_Chain/Token/01/Objects_Spiked_Chain_Token_01_Physical_Black.webm`,
                    },
                },
                '02': {
                    _markers: {
                        loop: { start: 1500, end: 2000 },
                        forcedEnd: 2000
                    },                    
                    color: {
                        orange: `${path}/Objects/Spiked_Chain/Token/02/Objects_Spiked_Chain_Token_02_Color_Orange.webm`,
                        red: `${path}/Objects/Spiked_Chain/Token/02/Objects_Spiked_Chain_Token_02_Color_Red.webm`,
                        yellow: `${path}/Objects/Spiked_Chain/Token/02/Objects_Spiked_Chain_Token_02_Color_Yellow.webm`,
                    },
                    physical: {
                        gold: `${path}/Objects/Spiked_Chain/Token/02/Objects_Spiked_Chain_Token_02_Physical_Gold.webm`,
                        iron: `${path}/Objects/Spiked_Chain/Token/02/Objects_Spiked_Chain_Token_02_Physical_Iron.webm`,
                        black: `${path}/Objects/Spiked_Chain/Token/02/Objects_Spiked_Chain_Token_02_Physical_Black.webm`,
                    },
                },
            },
        }, 
    };
    //--------------------
    //PARTICLE
    //--------------------
    database.particle = {
        '01': {
            one_shot: {
                blue: `${path}/Particle/Particle_01/OneShot/Particle_OneShot_01_Blue.webm`,
                green: `${path}/Particle/Particle_01/OneShot/Particle_OneShot_01_Green.webm`,
                orange: `${path}/Particle/Particle_01/OneShot/Particle_OneShot_01_Orange.webm`,
                red: `${path}/Particle/Particle_01/OneShot/Particle_OneShot_01_Red.webm`,
                white: `${path}/Particle/Particle_01/OneShot/Particle_OneShot_01_White.webm`,
            },
            loop: {
                blue: `${path}/Particle/Particle_01/Loop/Particle_Loop_01_Blue.webm`,
                green: `${path}/Particle/Particle_01/Loop/Particle_Loop_01_Green.webm`,
                orange: `${path}/Particle/Particle_01/Loop/Particle_Loop_01_Orange.webm`,
                red: `${path}/Particle/Particle_01/Loop/Particle_Loop_01_Red.webm`,
                white: `${path}/Particle/Particle_01/Loop/Particle_Loop_01_White.webm`,
            },
        },
        '02': {
           blue: `${path}/Particle/Particle_02/Particle_Loop_02_Blue.webm`, 
           green: `${path}/Particle/Particle_02/Particle_Loop_02_Green.webm`,
           orange: `${path}/Particle/Particle_02/Particle_Loop_02_Orange.webm`,
           red: `${path}/Particle/Particle_02/Particle_Loop_02_Red.webm`,
           white: `${path}/Particle/Particle_02/Particle_Loop_02_White.webm`,
        },
        '03': {
            blue: `${path}/Particle/Particle_03/Particle_03_Blue.webm`,
            green: `${path}/Particle/Particle_03/Particle_03_Green.webm`,
            orange: `${path}/Particle/Particle_03/Particle_03_Orange.webm`,
            red: `${path}/Particle/Particle_03/Particle_03_Red.webm`,
            white: `${path}/Particle/Particle_03/Particle_03_White.webm`,
        },
        '04': {
            blue: `${path}/Particle/Particle_04/Particle_04_Blue.webm`,
            green: `${path}/Particle/Particle_04/Particle_04_Green.webm`,
            orange: `${path}/Particle/Particle_04/Particle_04_Orange.webm`,
            red: `${path}/Particle/Particle_04/Particle_04_Red.webm`,
            white: `${path}/Particle/Particle_04/Particle_04_White.webm`,
        },
        '05': {
            blue: `${path}/Particle/Particle_05/Particle_05_Blue.webm`,
            green: `${path}/Particle/Particle_05/Particle_05_Green.webm`,
            orange: `${path}/Particle/Particle_05/Particle_05_Orange.webm`,
            red: `${path}/Particle/Particle_05/Particle_05_Red.webm`,
            white: `${path}/Particle/Particle_05/Particle_05_White.webm`,
        },
        '06': {
            blue: `${path}/Particle/Particle_06/Particle_06_Blue.webm`,
            green: `${path}/Particle/Particle_06/Particle_06_Green.webm`,
            orange: `${path}/Particle/Particle_06/Particle_06_Orange.webm`,
            red: `${path}/Particle/Particle_06/Particle_06_Red.webm`,
            white: `${path}/Particle/Particle_06/Particle_06_White.webm`,
        },
        '07': {
            blue: `${path}/Particle/Particle_07/Particle_07_Blue.webm`,
            green: `${path}/Particle/Particle_07/Particle_07_Green.webm`,
            orange: `${path}/Particle/Particle_07/Particle_07_Orange.webm`,
            red: `${path}/Particle/Particle_07/Particle_07_Red.webm`,
            white: `${path}/Particle/Particle_07/Particle_07_White.webm`,
        },
        '08': {
            blue: `${path}/Particle/Particle_08/Particle_08_Blue.webm`,
            green: `${path}/Particle/Particle_08/Particle_08_Green.webm`,
            orange: `${path}/Particle/Particle_08/Particle_08_Orange.webm`,
            red: `${path}/Particle/Particle_08/Particle_08_Red.webm`,
            white: `${path}/Particle/Particle_08/Particle_08_White.webm`,
        },
    };
    //--------------------
    //POISON
    //--------------------
    database.poison = {
        '01': {
            _markers: {
                loop: { start: 1500, end: 3000 }
            },
            green: {
                full: `${path}/Poison/01/Poison_01_Green.webm`,
                no_base: `${path}/Poison/01/Poison_01_Green_NoBase.webm`,
            },
            purple: {
                full: `${path}/Poison/01/Poison_01_Purple.webm`,
                no_base: `${path}/Poison/01/Poison_01_Purple_NoBase.webm`,
            },
            red: {
                full: `${path}/Poison/01/Poison_01_Red.webm`,
                no_base: `${path}/Poison/01/Poison_01_Red_NoBase.webm`,
            },
            teal: {
                full: `${path}/Poison/01/Poison_01_Teal.webm`,
                no_base: `${path}/Poison/01/Poison_01_Teal_NoBase.webm`,
            },
        },
        circle: {
            '01': {
                green: `${path}/Poison/Circle/Poison_Circle_01_Green.webm`,
                purple: `${path}/Poison/Circle/Poison_Circle_01_Purple.webm`,
                red: `${path}/Poison/Circle/Poison_Circle_01_Red.webm`,
                teal: `${path}/Poison/Circle/Poison_Circle_01_Teal.webm`,
                darkpurple: `${path}/Poison/Circle/Poison_Circle_01_Darkpurple.webm`,
            },
        },
        token_mask: {
            '01': {
                _markers: {
                    loop: { start: 1500, end: 3000 }
                },
                green: {
                    full: `${path}/Poison/Token_Mask/01/Poison_TokenMask_01_Green.webm`,
                    no_base: `${path}/Poison/Token_Mask/01/Poison_TokenMask_01_Green_NoBase.webm`,
                },
                purple: {
                    full: `${path}/Poison/Token_Mask/01/Poison_TokenMask_01_Purple.webm`,
                    no_base: `${path}/Poison/Token_Mask/01/Poison_TokenMask_01_Purple_NoBase.webm`,
                },
                red: {
                    full: `${path}/Poison/Token_Mask/01/Poison_TokenMask_01_Red.webm`,
                    no_base: `${path}/Poison/Token_Mask/01/Poison_TokenMask_01_Red_NoBase.webm`,
                },
                teal: {
                    full: `${path}/Poison/Token_Mask/01/Poison_TokenMask_01_Teal.webm`,
                    no_base: `${path}/Poison/Token_Mask/01/Poison_TokenMask_01_Teal_NoBase.webm`,
                },
            },
        },    
    };
    //--------------------
    //Pulse
    //--------------------
    database.pulse = {
        energy: {
            '01': {
                blue: `${path}/Pulse/Energy_01/Energy_Pulse_01_Blue.webm`,
                green: `${path}/Pulse/Energy_01/Energy_Pulse_01_Green.webm`,
                orange: `${path}/Pulse/Energy_01/Energy_Pulse_01_Orange.webm`,
                purple: `${path}/Pulse/Energy_01/Energy_Pulse_01_Purple.webm`,
                red: `${path}/Pulse/Energy_01/Energy_Pulse_01_Red.webm`,
                yellow: `${path}/Pulse/Energy_01/Energy_Pulse_01_Yellow.webm`,
            },
            '02': {
                fast: {
                    blue: `${path}/Pulse/Energy_02/Energy_Pulse_02_Blue_Fast.webm`,
                    green: `${path}/Pulse/Energy_02/Energy_Pulse_02_Green_Fast.webm`,
                    orange: `${path}/Pulse/Energy_02/Energy_Pulse_02_Orange_Fast.webm`,
                    purple: `${path}/Pulse/Energy_02/Energy_Pulse_02_Purple_Fast.webm`,
                    red: `${path}/Pulse/Energy_02/Energy_Pulse_02_Red_Fast.webm`,
                    yellow: `${path}/Pulse/Energy_02/Energy_Pulse_02_Yellow_Fast.webm`,
                    white: `${path}/Pulse/Energy_02/Energy_Pulse_02_White_Fast.webm`,
                },
                slow: {
                    blue: `${path}/Pulse/Energy_02/Energy_Pulse_02_Blue_Slow.webm`,
                    green: `${path}/Pulse/Energy_02/Energy_Pulse_02_Green_Slow.webm`,
                    orange: `${path}/Pulse/Energy_02/Energy_Pulse_02_Orange_Slow.webm`,
                    purple: `${path}/Pulse/Energy_02/Energy_Pulse_02_Purple_Slow.webm`,
                    red: `${path}/Pulse/Energy_02/Energy_Pulse_02_Red_Slow.webm`,
                    yellow: `${path}/Pulse/Energy_02/Energy_Pulse_02_Yellow_Slow.webm`,
                    white: `${path}/Pulse/Energy_02/Energy_Pulse_02_White_Slow.webm`,
                },
            },
            '03': {
                fast: {
                    blue: `${path}/Pulse/Energy_03/Energy_Pulse_03_Blue_Fast.webm`,
                    green: `${path}/Pulse/Energy_03/Energy_Pulse_03_Green_Fast.webm`,
                    orange: `${path}/Pulse/Energy_03/Energy_Pulse_03_Orange_Fast.webm`,
                    purple: `${path}/Pulse/Energy_03/Energy_Pulse_03_Purple_Fast.webm`,
                    red: `${path}/Pulse/Energy_03/Energy_Pulse_03_Red_Fast.webm`,
                    yellow: `${path}/Pulse/Energy_03/Energy_Pulse_03_Yellow_Fast.webm`,
                    white: `${path}/Pulse/Energy_03/Energy_Pulse_03_White_Fast.webm`,
                },
                slow: {
                    blue: `${path}/Pulse/Energy_03/Energy_Pulse_03_Blue_Slow.webm`,
                    green: `${path}/Pulse/Energy_03/Energy_Pulse_03_Green_Slow.webm`,
                    orange: `${path}/Pulse/Energy_03/Energy_Pulse_03_Orange_Slow.webm`,
                    purple: `${path}/Pulse/Energy_03/Energy_Pulse_03_Purple_Slow.webm`,
                    red: `${path}/Pulse/Energy_03/Energy_Pulse_03_Red_Slow.webm`,
                    yellow: `${path}/Pulse/Energy_03/Energy_Pulse_03_Yellow_Slow.webm`,
                    white: `${path}/Pulse/Energy_03/Energy_Pulse_03_White_Slow.webm`,
                },
            },
            '04': {
                blue: `${path}/Pulse/Energy_04/Energy_Pulse_04_Blue.webm`,
                yellow: `${path}/Pulse/Energy_04/Energy_Pulse_04_Yellow.webm`,
                white: `${path}/Pulse/Energy_04/Energy_Pulse_04_White.webm`,
            },
        },
        filigree: {
            '01': {
                blue: `${path}/Pulse/Filigree/01/Pulse_Filigree_01_Blue.webm`,
                green: `${path}/Pulse/Filigree/01/Pulse_Filigree_01_Green.webm`,
                orange: `${path}/Pulse/Filigree/01/Pulse_Filigree_01_Orange.webm`,
                purple: `${path}/Pulse/Filigree/01/Pulse_Filigree_01_Purple.webm`,
                red: `${path}/Pulse/Filigree/01/Pulse_Filigree_01_Red.webm`,
                yellow: `${path}/Pulse/Filigree/01/Pulse_Filigree_01_Yellow.webm`,
                white: `${path}/Pulse/Filigree/01/Pulse_Filigree_01_White.webm`,
                bronze: `${path}/Pulse/Filigree/01/Pulse_Filigree_01_Bronze.webm`,
                gold: `${path}/Pulse/Filigree/01/Pulse_Filigree_01_Gold.webm`,
                iron: `${path}/Pulse/Filigree/01/Pulse_Filigree_01_Iron.webm`,
                rose_gold: `${path}/Pulse/Filigree/01/Pulse_Filigree_01_Rosegold.webm`,
                silver: `${path}/Pulse/Filigree/01/Pulse_Filigree_01_Silver.webm`
            },
            '02': {
                blue: `${path}/Pulse/Filigree/02/Pulse_Filigree_02_Blue.webm`,
                green: `${path}/Pulse/Filigree/02/Pulse_Filigree_02_Green.webm`,
                orange: `${path}/Pulse/Filigree/02/Pulse_Filigree_02_Orange.webm`,
                purple: `${path}/Pulse/Filigree/02/Pulse_Filigree_02_Purple.webm`,
                red: `${path}/Pulse/Filigree/02/Pulse_Filigree_02_Red.webm`,
                yellow: `${path}/Pulse/Filigree/02/Pulse_Filigree_02_Yellow.webm`,
                white: `${path}/Pulse/Filigree/02/Pulse_Filigree_02_White.webm`,
                bronze: `${path}/Pulse/Filigree/02/Pulse_Filigree_02_Bronze.webm`,
                gold: `${path}/Pulse/Filigree/02/Pulse_Filigree_02_Gold.webm`,
                iron: `${path}/Pulse/Filigree/02/Pulse_Filigree_02_Iron.webm`,
                rose_gold: `${path}/Pulse/Filigree/02/Pulse_Filigree_02_Rosegold.webm`,
                silver: `${path}/Pulse/Filigree/02/Pulse_Filigree_02_Silver.webm`
            },
        },
    };
    //--------------------
    //SCREEN OVERLAY
    //--------------------
    database.screen_overlay = {
        bokeh:{
            gold: `${path}/Screen_Overlay/Bokeh/ScreenOverlay_Bokeh_Gold.webm`,
            orange: `${path}/Screen_Overlay/Bokeh/ScreenOverlay_Bokeh_Orange.webm`,
            white: `${path}/Screen_Overlay/Bokeh/ScreenOverlay_Bokeh_White.webm`,
        },
        cinema_bars: {
            _markers: {
                loop: { start: 2000, end: 4000 }    
            },
            '01': `${path}/Screen_Overlay/Cinema_Bars/Cinema_Bars.webm`,
            '02': `${path}/Screen_Overlay/Cinema_Bars/Cinema_Bars_Ultra_Wide.webm`,
        },
        embers: {
            '01': `${path}/Screen_Overlay/Embers/ScreenOverlay_Embers.webm`,
        },
        speed_lines: {
            center: {
                '01': {
                    black: `${path}/Screen_Overlay/Speed_Lines/SpeedLines_Black_01.webm`,
                    white: `${path}/Screen_Overlay/Speed_Lines/SpeedLines_White_01.webm`,
                },
                '02': {
                    black: `${path}/Screen_Overlay/Speed_Lines/SpeedLines_Black_02.webm`,
                    white: `${path}/Screen_Overlay/Speed_Lines/SpeedLines_White_02.webm`,
                },
            },
            horizontal: {
                '01': {
                    black: `${path}/Screen_Overlay/Speed_Lines/SpeedLines_Horizontal_Black_01.webm`,
                    white: `${path}/Screen_Overlay/Speed_Lines/SpeedLines_Horizontal_White_01.webm`,
                },
                '02': {
                    black: `${path}/Screen_Overlay/Speed_Lines/SpeedLines_Horizontal_Black_02.webm`,
                    white: `${path}/Screen_Overlay/Speed_Lines/SpeedLines_Horizontal_White_02.webm`,
                    bluepurple: `${path}/Screen_Overlay/Speed_Lines/SpeedLines_Horizontal_BluePurple_02.webm`,
                    redyellow: `${path}/Screen_Overlay/Speed_Lines/SpeedLines_Horizontal_RedYellow_02.webm`,
                },
            },
            vertical: {
                '01': {
                    black: `${path}/Screen_Overlay/Speed_Lines/SpeedLines_Vertical_Black_01.webm`,
                    white: `${path}/Screen_Overlay/Speed_Lines/SpeedLines_Vertical_White_01.webm`,
                },
                '02': {
                    black: `${path}/Screen_Overlay/Speed_Lines/SpeedLines_Vertical_Black_02.webm`,
                    white: `${path}/Screen_Overlay/Speed_Lines/SpeedLines_Vertical_White_02.webm`,
                    bluepurple: `${path}/Screen_Overlay/Speed_Lines/SpeedLines_Vertical_BluePurple_02.webm`,
                    redyellow: `${path}/Screen_Overlay/Speed_Lines/SpeedLines_Vertical_RedYellow_02.webm`,
                },
            },
        },
        wind_lines: {
            '01': { 
                white:`${path}/Screen_Overlay/Wind_Lines/ScreenOverlay_WindLines_01.webm`,
            },
            '02': {
                _markers: {
                    loop: { start: 500, end: 2500 }
                },
                white: `${path}/Screen_Overlay/Wind_Lines/ScreenOverlay_WindLines_02.webm`,
            },
        },
    };
    //--------------------
    //SLICE
    //--------------------
    database.slice = {
        '01': {
            black: {
                blue: `${path}/Slice/Slice_01/Slice_01_Black_Blue.webm`,
                green: `${path}/Slice/Slice_01/Slice_01_Black_Green.webm`,
                orange: `${path}/Slice/Slice_01/Slice_01_Black_Orange.webm`,
                purple: `${path}/Slice/Slice_01/Slice_01_Black_Purple.webm`,
                red: `${path}/Slice/Slice_01/Slice_01_Black_Red.webm`,
                yellow: `${path}/Slice/Slice_01/Slice_01_Black_Yellow.webm`,
                rainbow: `${path}/Slice/Slice_01/Slice_01_Black_Rainbow.webm`,
                colorless: `${path}/Slice/Slice_01/Slice_01_Black_Colorless.webm`,
            },
            color: {
                blue: `${path}/Slice/Slice_01/Slice_01_Color_Blue.webm`,
                green: `${path}/Slice/Slice_01/Slice_01_Color_Green.webm`,
                orange: `${path}/Slice/Slice_01/Slice_01_Color_Orange.webm`,
                purple: `${path}/Slice/Slice_01/Slice_01_Color_Purple.webm`,
                red: `${path}/Slice/Slice_01/Slice_01_Color_Red.webm`,
                yellow: `${path}/Slice/Slice_01/Slice_01_Color_Yellow.webm`,
                rainbow: `${path}/Slice/Slice_01/Slice_01_Color_Rainbow.webm`,
            },
            white: {
                blue: `${path}/Slice/Slice_01/Slice_01_White_Blue.webm`,
                green: `${path}/Slice/Slice_01/Slice_01_White_Green.webm`,
                orange: `${path}/Slice/Slice_01/Slice_01_White_Orange.webm`,
                purple: `${path}/Slice/Slice_01/Slice_01_White_Purple.webm`,
                red: `${path}/Slice/Slice_01/Slice_01_White_Red.webm`,
                yellow: `${path}/Slice/Slice_01/Slice_01_White_Yellow.webm`,
                rainbow: `${path}/Slice/Slice_01/Slice_01_White_Rainbow.webm`,
                colorless: `${path}/Slice/Slice_01/Slice_01_White_Colorless.webm`,
            },
        },
        '01_ranged': {
            _template: 'ranged',
            black: {
                blue: {
                    '05ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Blue_05ft.webm`,
                    '15ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Blue_15ft.webm`,
                    '30ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Blue_30ft.webm`,
                    '60ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Blue_60ft.webm`,
                    '90ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Blue_90ft.webm`,
                },
                green: {
                    '05ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Green_05ft.webm`,
                    '15ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Green_15ft.webm`,
                    '30ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Green_30ft.webm`,
                    '60ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Green_60ft.webm`,
                    '90ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Green_90ft.webm`,
                },
                orange: {
                    '05ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Orange_05ft.webm`,
                    '15ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Orange_15ft.webm`,
                    '30ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Orange_30ft.webm`,
                    '60ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Orange_60ft.webm`,
                    '90ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Orange_90ft.webm`,
                },
                purple: {
                    '05ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Purple_05ft.webm`,
                    '15ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Purple_15ft.webm`,
                    '30ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Purple_30ft.webm`,
                    '60ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Purple_60ft.webm`,
                    '90ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Purple_90ft.webm`,
                },
                red: {
                    '05ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Red_05ft.webm`,
                    '15ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Red_15ft.webm`,
                    '30ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Red_30ft.webm`,
                    '60ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Red_60ft.webm`,
                    '90ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Red_90ft.webm`,
                },
                yellow: {
                    '05ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Yellow_05ft.webm`,
                    '15ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Yellow_15ft.webm`,
                    '30ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Yellow_30ft.webm`,
                    '60ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Yellow_60ft.webm`,
                    '90ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Yellow_90ft.webm`, 
                },
                rainbow: {
                    '05ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Rainbow_05ft.webm`,
                    '15ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Rainbow_15ft.webm`,
                    '30ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Rainbow_30ft.webm`,
                    '60ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Rainbow_60ft.webm`,
                    '90ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Rainbow_90ft.webm`,
                },
                colorless: {
                    '05ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Colorless_05ft.webm`,
                    '15ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Colorless_15ft.webm`,
                    '30ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Colorless_30ft.webm`,
                    '60ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Colorless_60ft.webm`,
                    '90ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Black_Colorless_90ft.webm`,
                },
            },
            color: {
                blue: {
                    '05ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Color_Blue_05ft.webm`,
                    '15ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Color_Blue_15ft.webm`,
                    '30ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Color_Blue_30ft.webm`,
                    '60ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Color_Blue_60ft.webm`,
                    '90ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Color_Blue_90ft.webm`,
                },
                green: {
                    '05ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Color_Green_05ft.webm`,
                    '15ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Color_Green_15ft.webm`,
                    '30ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Color_Green_30ft.webm`,
                    '60ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Color_Green_60ft.webm`,
                    '90ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Color_Green_90ft.webm`,
                },
                orange: {
                    '05ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Color_Orange_05ft.webm`,
                    '15ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Color_Orange_15ft.webm`,
                    '30ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Color_Orange_30ft.webm`,
                    '60ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Color_Orange_60ft.webm`,
                    '90ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Color_Orange_90ft.webm`,
                },
                purple: {
                    '05ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Color_Purple_05ft.webm`,
                    '15ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Color_Purple_15ft.webm`,
                    '30ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Color_Purple_30ft.webm`,
                    '60ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Color_Purple_60ft.webm`,
                    '90ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Color_Purple_90ft.webm`,
                },
                red: {
                    '05ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Color_Red_05ft.webm`,
                    '15ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Color_Red_15ft.webm`,
                    '30ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Color_Red_30ft.webm`,
                    '60ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Color_Red_60ft.webm`,
                    '90ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Color_Red_90ft.webm`,
                },
                yellow: {
                    '05ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Color_Yellow_05ft.webm`,
                    '15ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Color_Yellow_15ft.webm`,
                    '30ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Color_Yellow_30ft.webm`,
                    '60ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Color_Yellow_60ft.webm`,
                    '90ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Color_Yellow_90ft.webm`,
                },
                rainbow: {
                    '05ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Color_Rainbow_05ft.webm`,
                    '15ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Color_Rainbow_15ft.webm`,
                    '30ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Color_Rainbow_30ft.webm`,
                    '60ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Color_Rainbow_60ft.webm`,
                    '90ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_Color_Rainbow_90ft.webm`,
                },
            },
            white: {
                blue: {
                    '05ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Blue_05ft.webm`,
                    '15ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Blue_15ft.webm`,
                    '30ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Blue_30ft.webm`,
                    '60ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Blue_60ft.webm`,
                    '90ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Blue_90ft.webm`,
                },
                green: {
                    '05ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Green_05ft.webm`,
                    '15ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Green_15ft.webm`,
                    '30ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Green_30ft.webm`,
                    '60ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Green_60ft.webm`,
                    '90ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Green_90ft.webm`,
                },
                orange: {
                    '05ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Orange_05ft.webm`,
                    '15ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Orange_15ft.webm`,
                    '30ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Orange_30ft.webm`,
                    '60ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Orange_60ft.webm`,
                    '90ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Orange_90ft.webm`,
                },
                purple: {
                    '05ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Purple_05ft.webm`,
                    '15ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Purple_15ft.webm`,
                    '30ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Purple_30ft.webm`,
                    '60ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Purple_60ft.webm`,
                    '90ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Purple_90ft.webm`,
                },
                red: {
                    '05ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Red_05ft.webm`,
                    '15ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Red_15ft.webm`,
                    '30ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Red_30ft.webm`,
                    '60ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Red_60ft.webm`,
                    '90ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Red_90ft.webm`,
                },
                yellow: {
                    '05ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Yellow_05ft.webm`,
                    '15ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Yellow_15ft.webm`,
                    '30ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Yellow_30ft.webm`,
                    '60ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Yellow_60ft.webm`,
                    '90ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Yellow_90ft.webm`,
                },
                rainbow: {
                    '05ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Rainbow_05ft.webm`,
                    '15ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Rainbow_15ft.webm`,
                    '30ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Rainbow_30ft.webm`,
                    '60ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Rainbow_60ft.webm`,
                    '90ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Rainbow_90ft.webm`,
                },
                colorless: {
                    '05ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Colorless_05ft.webm`,
                    '15ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Colorless_15ft.webm`,
                    '30ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Colorless_30ft.webm`,
                    '60ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Colorless_60ft.webm`,
                    '90ft': `${path}/Slice/Slice_01_Ranged/Slice_01_Ranged_White_Colorless_90ft.webm`,
                },                        
            },
        },
    };
    //--------------------
    //SMOKE
    //--------------------
    database.smoke = {
        '01': {
            green: `${path}/Smoke/Smoke_01/Smoke_01_Green.webm`,
            purple: `${path}/Smoke/Smoke_01/Smoke_01_Purple.webm`,
            black: `${path}/Smoke/Smoke_01/Smoke_01_Black.webm`,
            tan: `${path}/Smoke/Smoke_01/Smoke_01_Tan.webm`,
            white: `${path}/Smoke/Smoke_01/Smoke_01_White.webm`,
        },
        '02': {
            green: `${path}/Smoke/Smoke_02/Smoke_02_Green.webm`,
            purple: `${path}/Smoke/Smoke_02/Smoke_02_Purple.webm`,
            black: `${path}/Smoke/Smoke_02/Smoke_02_Black.webm`,
            tan: `${path}/Smoke/Smoke_02/Smoke_02_Tan.webm`,
            white: `${path}/Smoke/Smoke_02/Smoke_02_White.webm`,
        },
        '03': {
            green: `${path}/Smoke/Smoke_03/Smoke_03_Green.webm`,
            purple: `${path}/Smoke/Smoke_03/Smoke_03_Purple.webm`,
            black: `${path}/Smoke/Smoke_03/Smoke_03_Black.webm`,
            tan: `${path}/Smoke/Smoke_03/Smoke_03_Tan.webm`,
            white: `${path}/Smoke/Smoke_03/Smoke_03_White.webm`,
        },
        '04': {
            _markers: {
                loop: { start: 1000, end: 2000 }
            },
            green: `${path}/Smoke/Smoke_04/Smoke_04_Green.webm`,
            purple: `${path}/Smoke/Smoke_04/Smoke_04_Purple.webm`,
            black: `${path}/Smoke/Smoke_04/Smoke_04_Black.webm`,
            tan: `${path}/Smoke/Smoke_04/Smoke_04_Tan.webm`,
            white: `${path}/Smoke/Smoke_04/Smoke_04_White.webm`,
        },
        '05': {
            green: `${path}/Smoke/Smoke_05/Smoke_05_Green.webm`,
            purple: `${path}/Smoke/Smoke_05/Smoke_05_Purple.webm`,
            black: `${path}/Smoke/Smoke_05/Smoke_05_Black.webm`,
            tan: `${path}/Smoke/Smoke_05/Smoke_05_Tan.webm`,
            white: `${path}/Smoke/Smoke_05/Smoke_05_White.webm`,
        },
        '06': {
            green: `${path}/Smoke/Smoke_06/Smoke_06_Green.webm`,
            purple: `${path}/Smoke/Smoke_06/Smoke_06_Purple.webm`,
            black: `${path}/Smoke/Smoke_06/Smoke_06_Black.webm`,
            tan: `${path}/Smoke/Smoke_06/Smoke_06_Tan.webm`,
            white: `${path}/Smoke/Smoke_06/Smoke_06_White.webm`,
            greenblack: `${path}/Smoke/Smoke_06/Smoke_06_GreenBlack.webm`,
            purpleblack: `${path}/Smoke/Smoke_06/Smoke_06_PurpleBlack.webm`,
        },
        '07': {
            green: `${path}/Smoke/Smoke_07/Smoke_07_Green.webm`,
            purple: `${path}/Smoke/Smoke_07/Smoke_07_Purple.webm`,
            black: `${path}/Smoke/Smoke_07/Smoke_07_Black.webm`,
            tan: `${path}/Smoke/Smoke_07/Smoke_07_Tan.webm`,
            white: `${path}/Smoke/Smoke_07/Smoke_07_White.webm`,
        },
        token_mask: {
            '01': {
                blue: `${path}/Smoke/Token_Mask/Smoke_TokenMask_01_Blue.webm`,
                grey: `${path}/Smoke/Token_Mask/Smoke_TokenMask_01_Grey.webm`,
            },
        },
    };
    //--------------------
    //SOUND
    //--------------------
    database.sound = {
        roar: {
            '01': `${path}/Sound/Roar/Roar_01.webm`,
            '02': `${path}/Sound/Roar/Roar_02.webm`,
        },
    };
    //--------------------
    //STAR
    //--------------------
    database.star = {
        '01': {
            blue: `${path}/Star/Star_01/Star_01_Blue.webm`,
            green: `${path}/Star/Star_01/Star_01_Green.webm`,
            orange: `${path}/Star/Star_01/Star_01_Orange.webm`,
            purple: `${path}/Star/Star_01/Star_01_Purple.webm`,
            red: `${path}/Star/Star_01/Star_01_Red.webm`,
            yellow: `${path}/Star/Star_01/Star_01_Yellow.webm`,
            white: `${path}/Star/Star_01/Star_01_White.webm`,
            colorless: `${path}/Star/Star_01/Star_01_Colorless.webm`,
        },
        '02': {
            blue: `${path}/Star/Star_02/Star_02_Blue.webm`,
            green: `${path}/Star/Star_02/Star_02_Green.webm`,
            orange: `${path}/Star/Star_02/Star_02_Orange.webm`,
            purple: `${path}/Star/Star_02/Star_02_Purple.webm`,
            red: `${path}/Star/Star_02/Star_02_Red.webm`,
            yellow: `${path}/Star/Star_02/Star_02_Yellow.webm`,
            white: `${path}/Star/Star_02/Star_02_White.webm`,
            colorless: `${path}/Star/Star_02/Star_02_Colorless.webm`,
        },
        '03': {
            blue: `${path}/Star/Star_03/Star_03_Blue.webm`,
            green: `${path}/Star/Star_03/Star_03_Green.webm`,
            orange: `${path}/Star/Star_03/Star_03_Orange.webm`,
            purple: `${path}/Star/Star_03/Star_03_Purple.webm`,
            red: `${path}/Star/Star_03/Star_03_Red.webm`,
            yellow: `${path}/Star/Star_03/Star_03_Yellow.webm`,
            white: `${path}/Star/Star_03/Star_03_White.webm`,
        },
        constellation: {
            line: {
                '01': {
                    _markers: {
                        loop: { start: 1250, end: 2250 }
                    },                      
                    blue: {
                        '05ft': `${path}/Star/Constellation/Line/01/Star_Constellation_Line_01_Blue_05ft.webm`,
                        '15ft': `${path}/Star/Constellation/Line/01/Star_Constellation_Line_01_Blue_15ft.webm`,
                        '30ft': `${path}/Star/Constellation/Line/01/Star_Constellation_Line_01_Blue_30ft.webm`,
                        '60ft': `${path}/Star/Constellation/Line/01/Star_Constellation_Line_01_Blue_60ft.webm`,
                        '90ft': `${path}/Star/Constellation/Line/01/Star_Constellation_Line_01_Blue_90ft.webm`,
                    },
                    purple: {
                        '05ft': `${path}/Star/Constellation/Line/01/Star_Constellation_Line_01_Purple_05ft.webm`,
                        '15ft': `${path}/Star/Constellation/Line/01/Star_Constellation_Line_01_Purple_15ft.webm`,
                        '30ft': `${path}/Star/Constellation/Line/01/Star_Constellation_Line_01_Purple_30ft.webm`,
                        '60ft': `${path}/Star/Constellation/Line/01/Star_Constellation_Line_01_Purple_60ft.webm`,
                        '90ft': `${path}/Star/Constellation/Line/01/Star_Constellation_Line_01_Purple_90ft.webm`,
                    },
                    white: {
                        '05ft': `${path}/Star/Constellation/Line/01/Star_Constellation_Line_01_White_05ft.webm`,
                        '15ft': `${path}/Star/Constellation/Line/01/Star_Constellation_Line_01_White_15ft.webm`,
                        '30ft': `${path}/Star/Constellation/Line/01/Star_Constellation_Line_01_White_30ft.webm`,
                        '60ft': `${path}/Star/Constellation/Line/01/Star_Constellation_Line_01_White_60ft.webm`,
                        '90ft': `${path}/Star/Constellation/Line/01/Star_Constellation_Line_01_White_90ft.webm`,
                    },
                },
            },
        },
        shooting_star: {
            '01': {
                blue: `${path}/Star/Shooting_Star/Shooting_Star_01/Shooting_Star_01_Blue.webm`,
                purple: `${path}/Star/Shooting_Star/Shooting_Star_01/Shooting_Star_01_Purple.webm`,
                white: `${path}/Star/Shooting_Star/Shooting_Star_01/Shooting_Star_01_White.webm`,
                yellow: `${path}/Star/Shooting_Star/Shooting_Star_01/Shooting_Star_01_Yellow.webm`,
                colorless: `${path}/Star/Shooting_Star/Shooting_Star_01/Shooting_Star_01_Colorless.webm`,
            },
            '02': `${path}/Star/Shooting_Star/Shooting_Star_02/Shooting_Star_02.webm`,
        },
        twinkling_star: {
            '01': {
                blue: `${path}/Star/Twinkling_Star/Twinkling_Star_01/Twinkling_Star_01_Blue.webm`,
                green: `${path}/Star/Twinkling_Star/Twinkling_Star_01/Twinkling_Star_01_Green.webm`,
                orange: `${path}/Star/Twinkling_Star/Twinkling_Star_01/Twinkling_Star_01_Orange.webm`,
                purple: `${path}/Star/Twinkling_Star/Twinkling_Star_01/Twinkling_Star_01_Purple.webm`,
                red: `${path}/Star/Twinkling_Star/Twinkling_Star_01/Twinkling_Star_01_Red.webm`,
                white: `${path}/Star/Twinkling_Star/Twinkling_Star_01/Twinkling_Star_01_White.webm`,
                yellow: `${path}/Star/Twinkling_Star/Twinkling_Star_01/Twinkling_Star_01_Yellow.webm`,
                bluewhite: `${path}/Star/Twinkling_Star/Twinkling_Star_01/Twinkling_Star_01_BlueWhite.webm`,
                greenyellow: `${path}/Star/Twinkling_Star/Twinkling_Star_01/Twinkling_Star_01_GreenYellow.webm`,
                orangeyellow: `${path}/Star/Twinkling_Star/Twinkling_Star_01/Twinkling_Star_01_OrangeYellow.webm`,
                purpleyellow: `${path}/Star/Twinkling_Star/Twinkling_Star_01/Twinkling_Star_01_PurpleYellow.webm`,
                tealyellow: `${path}/Star/Twinkling_Star/Twinkling_Star_01/Twinkling_Star_01_TealYellow.webm`,
                yellowwhite: `${path}/Star/Twinkling_Star/Twinkling_Star_01/Twinkling_Star_01_YellowWhite.webm`,
                colorless: `${path}/Star/Twinkling_Star/Twinkling_Star_01/Twinkling_Star_01_Colorless.webm`,
            },
            '02': {
                blue: `${path}/Star/Twinkling_Star/Twinkling_Star_02/Twinkling_Star_02_Blue.webm`,
                green: `${path}/Star/Twinkling_Star/Twinkling_Star_02/Twinkling_Star_02_Green.webm`,
                orange: `${path}/Star/Twinkling_Star/Twinkling_Star_02/Twinkling_Star_02_Orange.webm`,
                purple: `${path}/Star/Twinkling_Star/Twinkling_Star_02/Twinkling_Star_02_Purple.webm`,
                red: `${path}/Star/Twinkling_Star/Twinkling_Star_02/Twinkling_Star_02_Red.webm`,
                yellow: `${path}/Star/Twinkling_Star/Twinkling_Star_02/Twinkling_Star_02_Yellow.webm`,
                white: `${path}/Star/Twinkling_Star/Twinkling_Star_02/Twinkling_Star_02_White.webm`,
                orangeyellow: `${path}/Star/Twinkling_Star/Twinkling_Star_02/Twinkling_Star_02_OrangeYellow.webm`,
                pinkyellow: `${path}/Star/Twinkling_Star/Twinkling_Star_02/Twinkling_Star_02_PinkYellow.webm`,
                tealyellow: `${path}/Star/Twinkling_Star/Twinkling_Star_02/Twinkling_Star_02_TealYellow.webm`,
                colorless: `${path}/Star/Twinkling_Star/Twinkling_Star_02/Twinkling_Star_02_Colorless.webm`,
            },
        },
    };
    //--------------------
    //SYMBOL   
    //--------------------
    database.symbol = {
        air: {
            '01': {
                _markers: {
                loop: { start: 750, end: 1500 }
                }, 
                blue: `${path}/Symbol/Air/01/Symbol_Air_01_Blue.webm`,
                green: `${path}/Symbol/Air/01/Symbol_Air_01_Green.webm`,
                tan: `${path}/Symbol/Air/01/Symbol_Air_01_Tan.webm`,
                white: `${path}/Symbol/Air/01/Symbol_Air_01_White.webm`,
                whiteblue: `${path}/Symbol/Air/01/Symbol_Air_01_WhiteBlue.webm`,
            },
        },
        animal: {
            bear: {
                blue: `${path}/Symbol/Animal/Bear/Animal_Symbol_Bear_Blue.webm`,
                green: `${path}/Symbol/Animal/Bear/Animal_Symbol_Bear_Green.webm`,
                orange: `${path}/Symbol/Animal/Bear/Animal_Symbol_Bear_Orange.webm`,
                purple: `${path}/Symbol/Animal/Bear/Animal_Symbol_Bear_Purple.webm`,
                red: `${path}/Symbol/Animal/Bear/Animal_Symbol_Bear_Red.webm`,
                yellow: `${path}/Symbol/Animal/Bear/Animal_Symbol_Bear_Yellow.webm`,
            },
            eagle: {
                blue: `${path}/Symbol/Animal/Eagle/Animal_Symbol_Eagle_Blue.webm`,
                green: `${path}/Symbol/Animal/Eagle/Animal_Symbol_Eagle_Green.webm`,
                orange: `${path}/Symbol/Animal/Eagle/Animal_Symbol_Eagle_Orange.webm`,
                purple: `${path}/Symbol/Animal/Eagle/Animal_Symbol_Eagle_Purple.webm`,
                red: `${path}/Symbol/Animal/Eagle/Animal_Symbol_Eagle_Red.webm`,
                yellow: `${path}/Symbol/Animal/Eagle/Animal_Symbol_Eagle_Yellow.webm`,
            },
            elk: {
                blue: `${path}/Symbol/Animal/Elk/Animal_Symbol_Elk_Blue.webm`,
                green: `${path}/Symbol/Animal/Elk/Animal_Symbol_Elk_Green.webm`,
                orange: `${path}/Symbol/Animal/Elk/Animal_Symbol_Elk_Orange.webm`,
                purple: `${path}/Symbol/Animal/Elk/Animal_Symbol_Elk_Purple.webm`,
                red: `${path}/Symbol/Animal/Elk/Animal_Symbol_Elk_Red.webm`,
                yellow: `${path}/Symbol/Animal/Elk/Animal_Symbol_Elk_Yellow.webm`,
            },
            tiger: {
                blue: `${path}/Symbol/Animal/Tiger/Animal_Symbol_Tiger_Blue.webm`,
                green: `${path}/Symbol/Animal/Tiger/Animal_Symbol_Tiger_Green.webm`,
                orange: `${path}/Symbol/Animal/Tiger/Animal_Symbol_Tiger_Orange.webm`,
                purple: `${path}/Symbol/Animal/Tiger/Animal_Symbol_Tiger_Purple.webm`,
                red: `${path}/Symbol/Animal/Tiger/Animal_Symbol_Tiger_Red.webm`,
                yellow: `${path}/Symbol/Animal/Tiger/Animal_Symbol_Tiger_Yellow.webm`,
            },
            wolf: {
                blue: `${path}/Symbol/Animal/Wolf/Animal_Symbol_Wolf_Blue.webm`,
                green: `${path}/Symbol/Animal/Wolf/Animal_Symbol_Wolf_Green.webm`,
                orange: `${path}/Symbol/Animal/Wolf/Animal_Symbol_Wolf_Orange.webm`,
                purple: `${path}/Symbol/Animal/Wolf/Animal_Symbol_Wolf_Purple.webm`,
                red: `${path}/Symbol/Animal/Wolf/Animal_Symbol_Wolf_Red.webm`,
                yellow: `${path}/Symbol/Animal/Wolf/Animal_Symbol_Wolf_Yellow.webm`,
            },
        },
        banner: {
            crown: {
               '01': {
                    _markers: {
                        loop: { start: 500, end: 1500 }
                    },   
                    blue: `${path}/Symbol/Banner/Crown/01/Banner_Crown_01_Blue.webm`,
                    green: `${path}/Symbol/Banner/Crown/01/Banner_Crown_01_Green.webm`,
                    orange: `${path}/Symbol/Banner/Crown/01/Banner_Crown_01_Orange.webm`,
                    purple: `${path}/Symbol/Banner/Crown/01/Banner_Crown_01_Purple.webm`,
                    red: `${path}/Symbol/Banner/Crown/01/Banner_Crown_01_Red.webm`,
                    yellow: `${path}/Symbol/Banner/Crown/01/Banner_Crown_01_Yellow.webm`,
                    black: `${path}/Symbol/Banner/Crown/01/Banner_Crown_01_Black.webm`,
                    white: `${path}/Symbol/Banner/Crown/01/Banner_Crown_01_White.webm`,
                    blueyellow: `${path}/Symbol/Banner/Crown/01/Banner_Crown_01_BlueYellow.webm`,
                    greenyellow: `${path}/Symbol/Banner/Crown/01/Banner_Crown_01_GreenYellow.webm`,
                    orangeyellow: `${path}/Symbol/Banner/Crown/01/Banner_Crown_01_OrangeYellow.webm`,
                    purpleyellow: `${path}/Symbol/Banner/Crown/01/Banner_Crown_01_PurpleYellow.webm`,
                    redyellow: `${path}/Symbol/Banner/Crown/01/Banner_Crown_01_RedYellow.webm`,
                    blackyellow: `${path}/Symbol/Banner/Crown/01/Banner_Crown_01_BlackYellow.webm`,
                    whiteyellow: `${path}/Symbol/Banner/Crown/01/Banner_Crown_01_WhiteYellow.webm`,
               }, 
            },
            dragon: {
                '01': {
                    _markers: {
                        loop: { start: 500, end: 1500 }
                    },   
                    blue: `${path}/Symbol/Banner/Dragon/01/Banner_Dragon_01_Blue.webm`,
                    green: `${path}/Symbol/Banner/Dragon/01/Banner_Dragon_01_Green.webm`,
                    red: `${path}/Symbol/Banner/Dragon/01/Banner_Dragon_01_Red.webm`,
                    black: `${path}/Symbol/Banner/Dragon/01/Banner_Dragon_01_Black.webm`,
                    white: `${path}/Symbol/Banner/Dragon/01/Banner_Dragon_01_White.webm`,
                    blueyellow: `${path}/Symbol/Banner/Dragon/01/Banner_Dragon_01_BlueYellow.webm`,
                    greenyellow: `${path}/Symbol/Banner/Dragon/01/Banner_Dragon_01_GreenYellow.webm`,
                    redorange: `${path}/Symbol/Banner/Dragon/01/Banner_Dragon_01_RedOrange.webm`,
                    blackgreen: `${path}/Symbol/Banner/Dragon/01/Banner_Dragon_01_BlackGreen.webm`,
                    whiteblue: `${path}/Symbol/Banner/Dragon/01/Banner_Dragon_01_WhiteBlue.webm`,
                },
            },
            lion: {
                '01': {
                    _markers: {
                        loop: { start: 500, end: 1500 }
                    },
                    blue: `${path}/Symbol/Banner/Lion/01/Banner_Lion_01_Blue.webm`,
                    orange: `${path}/Symbol/Banner/Lion/01/Banner_Lion_01_Orange.webm`,
                    purple: `${path}/Symbol/Banner/Lion/01/Banner_Lion_01_Purple.webm`,
                    red: `${path}/Symbol/Banner/Lion/01/Banner_Lion_01_Red.webm`,
                    black: `${path}/Symbol/Banner/Lion/01/Banner_Lion_01_Black.webm`,
                    white: `${path}/Symbol/Banner/Lion/01/Banner_Lion_01_White.webm`,
                    blueyellow: `${path}/Symbol/Banner/Lion/01/Banner_Lion_01_BlueYellow.webm`,
                    orangeyellow: `${path}/Symbol/Banner/Lion/01/Banner_Lion_01_OrangeYellow.webm`,
                    purpleyellow: `${path}/Symbol/Banner/Lion/01/Banner_Lion_01_PurpleYellow.webm`,
                    redyellow: `${path}/Symbol/Banner/Lion/01/Banner_Lion_01_RedYellow.webm`,
                    blackyellow: `${path}/Symbol/Banner/Lion/01/Banner_Lion_01_BlackYellow.webm`,
                    whiteyellow: `${path}/Symbol/Banner/Lion/01/Banner_Lion_01_WhiteYellow.webm`,
                },
            },
            sword: {
                '01': {
                    _markers: {
                        loop: { start: 500, end: 1500 }
                    },
                    blue: `${path}/Symbol/Banner/Sword/01/Banner_Sword_01_Blue.webm`,
                    green: `${path}/Symbol/Banner/Sword/01/Banner_Sword_01_Green.webm`,
                    orange: `${path}/Symbol/Banner/Sword/01/Banner_Sword_01_Orange.webm`,
                    purple: `${path}/Symbol/Banner/Sword/01/Banner_Sword_01_Purple.webm`,
                    red: `${path}/Symbol/Banner/Sword/01/Banner_Sword_01_Red.webm`,
                    yellow: `${path}/Symbol/Banner/Sword/01/Banner_Sword_01_Yellow.webm`,
                },
            },
            tree: {
                '01': {
                    _markers: {
                        loop: { start: 500, end: 1500 }
                    },
                    blue: `${path}/Symbol/Banner/Tree/01/Banner_Tree_01_Blue.webm`,
                    green: `${path}/Symbol/Banner/Tree/01/Banner_Tree_01_Green.webm`,
                    orange: `${path}/Symbol/Banner/Tree/01/Banner_Tree_01_Orange.webm`,
                    pink: `${path}/Symbol/Banner/Tree/01/Banner_Tree_01_Pink.webm`,
                    red: `${path}/Symbol/Banner/Tree/01/Banner_Tree_01_Red.webm`,
                    yellow: `${path}/Symbol/Banner/Tree/01/Banner_Tree_01_Yellow.webm`,
                    white: `${path}/Symbol/Banner/Tree/01/Banner_Tree_01_White.webm`,
                },
            },
        },
        constellation: {
            complete: {
                _markers: {
                    loop: { start: 1500, end: 2750 }
                },                  
                '01': {
                    aid: {
                        blue: `${path}/Symbol/Constellation/Complete/01/Symbol_Constellation_Complete_01_Aid_Blue.webm`,
                        purple: `${path}/Symbol/Constellation/Complete/01/Symbol_Constellation_Complete_01_Aid_Purple.webm`,
                        white: `${path}/Symbol/Constellation/Complete/01/Symbol_Constellation_Complete_01_Aid_White.webm`,
                    },
                    balance: {
                        blue: `${path}/Symbol/Constellation/Complete/01/Symbol_Constellation_Complete_01_Balance_Blue.webm`,
                        purple: `${path}/Symbol/Constellation/Complete/01/Symbol_Constellation_Complete_01_Balance_Purple.webm`,
                        white: `${path}/Symbol/Constellation/Complete/01/Symbol_Constellation_Complete_01_Balance_White.webm`,
                    },
                    death: {
                        blue: `${path}/Symbol/Constellation/Complete/01/Symbol_Constellation_Complete_01_Death_Blue.webm`,
                        purple: `${path}/Symbol/Constellation/Complete/01/Symbol_Constellation_Complete_01_Death_Purple.webm`,
                        white: `${path}/Symbol/Constellation/Complete/01/Symbol_Constellation_Complete_01_Death_White.webm`,
                    },
                    fire: {
                        blue: `${path}/Symbol/Constellation/Complete/01/Symbol_Constellation_Complete_01_Fire_Blue.webm`,
                        purple: `${path}/Symbol/Constellation/Complete/01/Symbol_Constellation_Complete_01_Fire_Purple.webm`,
                        white: `${path}/Symbol/Constellation/Complete/01/Symbol_Constellation_Complete_01_Fire_White.webm`,
                    },
                    flower: {
                        blue: `${path}/Symbol/Constellation/Complete/01/Symbol_Constellation_Complete_01_Flower_Blue.webm`,
                        purple: `${path}/Symbol/Constellation/Complete/01/Symbol_Constellation_Complete_01_Flower_Purple.webm`,
                        white: `${path}/Symbol/Constellation/Complete/01/Symbol_Constellation_Complete_01_Flower_White.webm`,
                    },
                    moon: {
                        blue: `${path}/Symbol/Constellation/Complete/01/Symbol_Constellation_Complete_01_Moon_Blue.webm`,
                        purple: `${path}/Symbol/Constellation/Complete/01/Symbol_Constellation_Complete_01_Moon_Purple.webm`,
                        white: `${path}/Symbol/Constellation/Complete/01/Symbol_Constellation_Complete_01_Moon_White.webm`,
                    },
                    sun: {
                        blue: `${path}/Symbol/Constellation/Complete/01/Symbol_Constellation_Complete_01_Sun_Blue.webm`,
                        purple: `${path}/Symbol/Constellation/Complete/01/Symbol_Constellation_Complete_01_Sun_Purple.webm`,
                        white: `${path}/Symbol/Constellation/Complete/01/Symbol_Constellation_Complete_01_Sun_White.webm`,
                    },
                    twins: {
                        blue: `${path}/Symbol/Constellation/Complete/01/Symbol_Constellation_Complete_01_Twins_Blue.webm`,
                        purple: `${path}/Symbol/Constellation/Complete/01/Symbol_Constellation_Complete_01_Twins_Purple.webm`,
                        white: `${path}/Symbol/Constellation/Complete/01/Symbol_Constellation_Complete_01_Twins_White.webm`,
                    },
                    valor: {
                        blue: `${path}/Symbol/Constellation/Complete/01/Symbol_Constellation_Complete_01_Valor_Blue.webm`,
                        purple: `${path}/Symbol/Constellation/Complete/01/Symbol_Constellation_Complete_01_Valor_Purple.webm`,
                        white: `${path}/Symbol/Constellation/Complete/01/Symbol_Constellation_Complete_01_Valor_White.webm`,
                    },
                    water: {
                        blue: `${path}/Symbol/Constellation/Complete/01/Symbol_Constellation_Complete_01_Water_Blue.webm`,
                        purple: `${path}/Symbol/Constellation/Complete/01/Symbol_Constellation_Complete_01_Water_Purple.webm`,
                        white: `${path}/Symbol/Constellation/Complete/01/Symbol_Constellation_Complete_01_Water_White.webm`,
                    },
                },
                '02': {
                    aid: {
                        blue: `${path}/Symbol/Constellation/Complete/02/Symbol_Constellation_Complete_02_Aid_Blue.webm`,
                        black: `${path}/Symbol/Constellation/Complete/02/Symbol_Constellation_Complete_02_Aid_Black.webm`,
                    },
                    balance: {
                        blue: `${path}/Symbol/Constellation/Complete/02/Symbol_Constellation_Complete_02_Balance_Blue.webm`,
                        black: `${path}/Symbol/Constellation/Complete/02/Symbol_Constellation_Complete_02_Balance_Black.webm`,
                    },
                    death: {
                        blue: `${path}/Symbol/Constellation/Complete/02/Symbol_Constellation_Complete_02_Death_Blue.webm`,
                        black: `${path}/Symbol/Constellation/Complete/02/Symbol_Constellation_Complete_02_Death_Black.webm`,
                    },
                    fire: {
                        blue: `${path}/Symbol/Constellation/Complete/02/Symbol_Constellation_Complete_02_Fire_Blue.webm`,
                        black: `${path}/Symbol/Constellation/Complete/02/Symbol_Constellation_Complete_02_Fire_Black.webm`,
                    },
                    flower: {
                        blue: `${path}/Symbol/Constellation/Complete/02/Symbol_Constellation_Complete_02_Flower_Blue.webm`,
                        black: `${path}/Symbol/Constellation/Complete/02/Symbol_Constellation_Complete_02_Flower_Black.webm`,
                    },
                    moon: {
                        blue: `${path}/Symbol/Constellation/Complete/02/Symbol_Constellation_Complete_02_Moon_Blue.webm`,
                        black: `${path}/Symbol/Constellation/Complete/02/Symbol_Constellation_Complete_02_Moon_Black.webm`,
                    },
                    sun: {
                        blue: `${path}/Symbol/Constellation/Complete/02/Symbol_Constellation_Complete_02_Sun_Blue.webm`,
                        black: `${path}/Symbol/Constellation/Complete/02/Symbol_Constellation_Complete_02_Sun_Black.webm`,
                    },
                    twins: {
                        blue: `${path}/Symbol/Constellation/Complete/02/Symbol_Constellation_Complete_02_Twins_Blue.webm`,
                        black: `${path}/Symbol/Constellation/Complete/02/Symbol_Constellation_Complete_02_Twins_Black.webm`,
                    },
                    valor: {
                        blue: `${path}/Symbol/Constellation/Complete/02/Symbol_Constellation_Complete_02_Valor_Blue.webm`,
                        black: `${path}/Symbol/Constellation/Complete/02/Symbol_Constellation_Complete_02_Valor_Black.webm`,
                    },
                    water: {
                        blue: `${path}/Symbol/Constellation/Complete/02/Symbol_Constellation_Complete_02_Water_Blue.webm`,
                        black: `${path}/Symbol/Constellation/Complete/02/Symbol_Constellation_Complete_02_Water_Black.webm`,
                    },
                },                
            },
            stars_only: {
                _markers: {
                    loop: { start: 1500, end: 2750 }
                },                   
                aid: {
                    blue: `${path}/Symbol/Constellation/Stars_Only/Symbol_Constellation_Stars_Only_Aid_Blue.webm`,
                    purple: `${path}/Symbol/Constellation/Stars_Only/Symbol_Constellation_Stars_Only_Aid_Purple.webm`,
                    white: `${path}/Symbol/Constellation/Stars_Only/Symbol_Constellation_Stars_Only_Aid_White.webm`,
                },
                balance: {
                    blue: `${path}/Symbol/Constellation/Stars_Only/Symbol_Constellation_Stars_Only_Balance_Blue.webm`,
                    purple: `${path}/Symbol/Constellation/Stars_Only/Symbol_Constellation_Stars_Only_Balance_Purple.webm`,
                    white: `${path}/Symbol/Constellation/Stars_Only/Symbol_Constellation_Stars_Only_Balance_White.webm`,
                },
                death: {
                    blue: `${path}/Symbol/Constellation/Stars_Only/Symbol_Constellation_Stars_Only_Death_Blue.webm`,
                    purple: `${path}/Symbol/Constellation/Stars_Only/Symbol_Constellation_Stars_Only_Death_Purple.webm`,
                    white: `${path}/Symbol/Constellation/Stars_Only/Symbol_Constellation_Stars_Only_Death_White.webm`,
                },
                fire: {
                    blue: `${path}/Symbol/Constellation/Stars_Only/Symbol_Constellation_Stars_Only_Fire_Blue.webm`,
                    purple: `${path}/Symbol/Constellation/Stars_Only/Symbol_Constellation_Stars_Only_Fire_Purple.webm`,
                    white: `${path}/Symbol/Constellation/Stars_Only/Symbol_Constellation_Stars_Only_Fire_White.webm`,
                },
                flower: {
                    blue: `${path}/Symbol/Constellation/Stars_Only/Symbol_Constellation_Stars_Only_Flower_Blue.webm`,
                    purple: `${path}/Symbol/Constellation/Stars_Only/Symbol_Constellation_Stars_Only_Flower_Purple.webm`,
                    white: `${path}/Symbol/Constellation/Stars_Only/Symbol_Constellation_Stars_Only_Flower_White.webm`,
                },
                moon: {
                    blue: `${path}/Symbol/Constellation/Stars_Only/Symbol_Constellation_Stars_Only_Moon_Blue.webm`,
                    purple: `${path}/Symbol/Constellation/Stars_Only/Symbol_Constellation_Stars_Only_Moon_Purple.webm`,
                    white: `${path}/Symbol/Constellation/Stars_Only/Symbol_Constellation_Stars_Only_Moon_White.webm`,
                },
                sun: {
                    blue: `${path}/Symbol/Constellation/Stars_Only/Symbol_Constellation_Stars_Only_Sun_Blue.webm`,
                    purple: `${path}/Symbol/Constellation/Stars_Only/Symbol_Constellation_Stars_Only_Sun_Purple.webm`,
                    white: `${path}/Symbol/Constellation/Stars_Only/Symbol_Constellation_Stars_Only_Sun_White.webm`,
                },
                twins: {
                    blue: `${path}/Symbol/Constellation/Stars_Only/Symbol_Constellation_Stars_Only_Twins_Blue.webm`,
                    purple: `${path}/Symbol/Constellation/Stars_Only/Symbol_Constellation_Stars_Only_Twins_Purple.webm`,
                    white: `${path}/Symbol/Constellation/Stars_Only/Symbol_Constellation_Stars_Only_Twins_White.webm`,
                },
                valor: {
                    blue: `${path}/Symbol/Constellation/Stars_Only/Symbol_Constellation_Stars_Only_Valor_Blue.webm`,
                    purple: `${path}/Symbol/Constellation/Stars_Only/Symbol_Constellation_Stars_Only_Valor_Purple.webm`,
                    white: `${path}/Symbol/Constellation/Stars_Only/Symbol_Constellation_Stars_Only_Valor_White.webm`,
                },
                water: {
                    blue: `${path}/Symbol/Constellation/Stars_Only/Symbol_Constellation_Stars_Only_Water_Blue.webm`,
                    purple: `${path}/Symbol/Constellation/Stars_Only/Symbol_Constellation_Stars_Only_Water_Purple.webm`,
                    white: `${path}/Symbol/Constellation/Stars_Only/Symbol_Constellation_Stars_Only_Water_White.webm`,
                },    
            },
            symbol_only: {
                '01': {
                    aid: {
                        blue: `${path}/Symbol/Constellation/Symbol_Only/01/Symbol_Constellation_Symbol_Only_01_Aid_Blue.webm`,
                        purple: `${path}/Symbol/Constellation/Symbol_Only/01/Symbol_Constellation_Symbol_Only_01_Aid_Purple.webm`,
                        white: `${path}/Symbol/Constellation/Symbol_Only/01/Symbol_Constellation_Symbol_Only_01_Aid_White.webm`,
                    },
                    balance: {
                        blue: `${path}/Symbol/Constellation/Symbol_Only/01/Symbol_Constellation_Symbol_Only_01_Balance_Blue.webm`,
                        purple: `${path}/Symbol/Constellation/Symbol_Only/01/Symbol_Constellation_Symbol_Only_01_Balance_Purple.webm`,
                        white: `${path}/Symbol/Constellation/Symbol_Only/01/Symbol_Constellation_Symbol_Only_01_Balance_White.webm`,
                    },
                    death: {
                        blue: `${path}/Symbol/Constellation/Symbol_Only/01/Symbol_Constellation_Symbol_Only_01_Death_Blue.webm`,
                        purple: `${path}/Symbol/Constellation/Symbol_Only/01/Symbol_Constellation_Symbol_Only_01_Death_Purple.webm`,
                        white: `${path}/Symbol/Constellation/Symbol_Only/01/Symbol_Constellation_Symbol_Only_01_Death_White.webm`,
                    },
                    fire: {
                        blue: `${path}/Symbol/Constellation/Symbol_Only/01/Symbol_Constellation_Symbol_Only_01_Fire_Blue.webm`,
                        purple: `${path}/Symbol/Constellation/Symbol_Only/01/Symbol_Constellation_Symbol_Only_01_Fire_Purple.webm`,
                        white: `${path}/Symbol/Constellation/Symbol_Only/01/Symbol_Constellation_Symbol_Only_01_Fire_White.webm`,
                    },
                    flower: {
                        blue: `${path}/Symbol/Constellation/Symbol_Only/01/Symbol_Constellation_Symbol_Only_01_Flower_Blue.webm`,
                        purple: `${path}/Symbol/Constellation/Symbol_Only/01/Symbol_Constellation_Symbol_Only_01_Flower_Purple.webm`,
                        white: `${path}/Symbol/Constellation/Symbol_Only/01/Symbol_Constellation_Symbol_Only_01_Flower_White.webm`,
                    },
                    moon: {
                        blue: `${path}/Symbol/Constellation/Symbol_Only/01/Symbol_Constellation_Symbol_Only_01_Moon_Blue.webm`,
                        purple: `${path}/Symbol/Constellation/Symbol_Only/01/Symbol_Constellation_Symbol_Only_01_Moon_Purple.webm`,
                        white: `${path}/Symbol/Constellation/Symbol_Only/01/Symbol_Constellation_Symbol_Only_01_Moon_White.webm`,
                    },
                    sun: {
                        blue: `${path}/Symbol/Constellation/Symbol_Only/01/Symbol_Constellation_Symbol_Only_01_Sun_Blue.webm`,
                        purple: `${path}/Symbol/Constellation/Symbol_Only/01/Symbol_Constellation_Symbol_Only_01_Sun_Purple.webm`,
                        white: `${path}/Symbol/Constellation/Symbol_Only/01/Symbol_Constellation_Symbol_Only_01_Sun_White.webm`,
                    },
                    twins: {
                        blue: `${path}/Symbol/Constellation/Symbol_Only/01/Symbol_Constellation_Symbol_Only_01_Twins_Blue.webm`,
                        purple: `${path}/Symbol/Constellation/Symbol_Only/01/Symbol_Constellation_Symbol_Only_01_Twins_Purple.webm`,
                        white: `${path}/Symbol/Constellation/Symbol_Only/01/Symbol_Constellation_Symbol_Only_01_Twins_White.webm`,
                    },
                    valor: {
                        blue: `${path}/Symbol/Constellation/Symbol_Only/01/Symbol_Constellation_Symbol_Only_01_Valor_Blue.webm`,
                        purple: `${path}/Symbol/Constellation/Symbol_Only/01/Symbol_Constellation_Symbol_Only_01_Valor_Purple.webm`,
                        white: `${path}/Symbol/Constellation/Symbol_Only/01/Symbol_Constellation_Symbol_Only_01_Valor_White.webm`,
                    },
                    water: {
                        blue: `${path}/Symbol/Constellation/Symbol_Only/01/Symbol_Constellation_Symbol_Only_01_Water_Blue.webm`,
                        purple: `${path}/Symbol/Constellation/Symbol_Only/01/Symbol_Constellation_Symbol_Only_01_Water_Purple.webm`,
                        white: `${path}/Symbol/Constellation/Symbol_Only/01/Symbol_Constellation_Symbol_Only_01_Water_White.webm`,
                    },
                },
                '02': {
                    aid: {
                        blue: `${path}/Symbol/Constellation/Symbol_Only/02/Symbol_Constellation_Symbol_Only_02_Aid_Blue.webm`,
                        black: `${path}/Symbol/Constellation/Symbol_Only/02/Symbol_Constellation_Symbol_Only_02_Aid_Black.webm`,
                    },
                    balance: {
                        blue: `${path}/Symbol/Constellation/Symbol_Only/02/Symbol_Constellation_Symbol_Only_02_Balance_Blue.webm`,
                        black: `${path}/Symbol/Constellation/Symbol_Only/02/Symbol_Constellation_Symbol_Only_02_Balance_Black.webm`,
                    },
                    death: {
                        blue: `${path}/Symbol/Constellation/Symbol_Only/02/Symbol_Constellation_Symbol_Only_02_Death_Blue.webm`,
                        black: `${path}/Symbol/Constellation/Symbol_Only/02/Symbol_Constellation_Symbol_Only_02_Death_Black.webm`,
                    },
                    fire: {
                        blue: `${path}/Symbol/Constellation/Symbol_Only/02/Symbol_Constellation_Symbol_Only_02_Fire_Blue.webm`,
                        black: `${path}/Symbol/Constellation/Symbol_Only/02/Symbol_Constellation_Symbol_Only_02_Fire_Black.webm`,
                    },
                    flower: {
                        blue: `${path}/Symbol/Constellation/Symbol_Only/02/Symbol_Constellation_Symbol_Only_02_Flower_Blue.webm`,
                        black: `${path}/Symbol/Constellation/Symbol_Only/02/Symbol_Constellation_Symbol_Only_02_Flower_Black.webm`,
                    },
                    moon: {
                        blue: `${path}/Symbol/Constellation/Symbol_Only/02/Symbol_Constellation_Symbol_Only_02_Moon_Blue.webm`,
                        black: `${path}/Symbol/Constellation/Symbol_Only/02/Symbol_Constellation_Symbol_Only_02_Moon_Black.webm`,
                    },
                    sun: {
                        blue: `${path}/Symbol/Constellation/Symbol_Only/02/Symbol_Constellation_Symbol_Only_02_Sun_Blue.webm`,
                        black: `${path}/Symbol/Constellation/Symbol_Only/02/Symbol_Constellation_Symbol_Only_02_Sun_Black.webm`,
                    },
                    twins: {
                        blue: `${path}/Symbol/Constellation/Symbol_Only/02/Symbol_Constellation_Symbol_Only_02_Twins_Blue.webm`,
                        black: `${path}/Symbol/Constellation/Symbol_Only/02/Symbol_Constellation_Symbol_Only_02_Twins_Black.webm`,
                    },
                    valor: {
                        blue: `${path}/Symbol/Constellation/Symbol_Only/02/Symbol_Constellation_Symbol_Only_02_Valor_Blue.webm`,
                        black: `${path}/Symbol/Constellation/Symbol_Only/02/Symbol_Constellation_Symbol_Only_02_Valor_Black.webm`,
                    },
                    water: {
                        blue: `${path}/Symbol/Constellation/Symbol_Only/02/Symbol_Constellation_Symbol_Only_02_Water_Blue.webm`,
                        black: `${path}/Symbol/Constellation/Symbol_Only/02/Symbol_Constellation_Symbol_Only_02_Water_Black.webm`,
                    },
                }, 
            },            
        },
        evil_face: {
            '01': {
                _markers: {
                    loop: { start: 250, end: 750 }
                },
                blue: `${path}/Symbol/Evil_Face/01/Symbol_Evil_Face_01_Blue.webm`,
                green: `${path}/Symbol/Evil_Face/01/Symbol_Evil_Face_01_Green.webm`,
                orange: `${path}/Symbol/Evil_Face/01/Symbol_Evil_Face_01_Orange.webm`,
                purple: `${path}/Symbol/Evil_Face/01/Symbol_Evil_Face_01_Purple.webm`,
                red: `${path}/Symbol/Evil_Face/01/Symbol_Evil_Face_01_Red.webm`,
                yellow: `${path}/Symbol/Evil_Face/01/Symbol_Evil_Face_01_Yellow.webm`,
                white: `${path}/Symbol/Evil_Face/01/Symbol_Evil_Face_01_White.webm`,
            },
        },
        eye: {
            '01': {
                _markers: {
                    loop: { start: 1033, end: 1967 }
                },
                blue: `${path}/Symbol/Eye/01/Symbol_Eye_01_Blue.webm`,
                green: `${path}/Symbol/Eye/01/Symbol_Eye_01_Green.webm`,
                orange: `${path}/Symbol/Eye/01/Symbol_Eye_01_Orange.webm`,
                purple: `${path}/Symbol/Eye/01/Symbol_Eye_01_Purple.webm`,
                red: `${path}/Symbol/Eye/01/Symbol_Eye_01_Red.webm`,
                yellow: `${path}/Symbol/Eye/01/Symbol_Eye_01_Yellow.webm`,
            },
        },
        filigree: {
            '01': {
                _markers: {
                    loop: { start: 1250, end: 1500 }
                },
                blue: `${path}/Symbol/Filigree/01/Symbol_Filigree_01_Blue.webm`,
                green: `${path}/Symbol/Filigree/01/Symbol_Filigree_01_Green.webm`,
                orange: `${path}/Symbol/Filigree/01/Symbol_Filigree_01_Orange.webm`,
                purple: `${path}/Symbol/Filigree/01/Symbol_Filigree_01_Purple.webm`,
                red: `${path}/Symbol/Filigree/01/Symbol_Filigree_01_Red.webm`,
                yellow: `${path}/Symbol/Filigree/01/Symbol_Filigree_01_Yellow.webm`,
                white: `${path}/Symbol/Filigree/01/Symbol_Filigree_01_White.webm`,
                bronze: `${path}/Symbol/Filigree/01/Symbol_Filigree_01_Bronze.webm`,
                gold: `${path}/Symbol/Filigree/01/Symbol_Filigree_01_Gold.webm`,
                iron: `${path}/Symbol/Filigree/01/Symbol_Filigree_01_Iron.webm`,
                rose_gold: `${path}/Symbol/Filigree/01/Symbol_Filigree_01_Rosegold.webm`,
                silver: `${path}/Symbol/Filigree/01/Symbol_Filigree_01_Silver.webm`,
            },
            '02': {
                _markers: {
                    loop: { start: 1250, end: 1500 }
                },
                blue: `${path}/Symbol/Filigree/02/Symbol_Filigree_02_Blue.webm`,
                green: `${path}/Symbol/Filigree/02/Symbol_Filigree_02_Green.webm`,
                orange: `${path}/Symbol/Filigree/02/Symbol_Filigree_02_Orange.webm`,
                purple: `${path}/Symbol/Filigree/02/Symbol_Filigree_02_Purple.webm`,
                red: `${path}/Symbol/Filigree/02/Symbol_Filigree_02_Red.webm`,
                yellow: `${path}/Symbol/Filigree/02/Symbol_Filigree_02_Yellow.webm`,
                white: `${path}/Symbol/Filigree/02/Symbol_Filigree_02_White.webm`,
                bronze: `${path}/Symbol/Filigree/02/Symbol_Filigree_02_Bronze.webm`,
                gold: `${path}/Symbol/Filigree/02/Symbol_Filigree_02_Gold.webm`,
                iron: `${path}/Symbol/Filigree/02/Symbol_Filigree_02_Iron.webm`,
                rose_gold: `${path}/Symbol/Filigree/02/Symbol_Filigree_02_Rosegold.webm`,
                silver: `${path}/Symbol/Filigree/02/Symbol_Filigree_02_Silver.webm`,
            },
            '03': {
                _markers: {
                    loop: { start: 1250, end: 1500 }
                },
                blue: `${path}/Symbol/Filigree/03/Symbol_Filigree_03_Blue.webm`,
                green: `${path}/Symbol/Filigree/03/Symbol_Filigree_03_Green.webm`,
                orange: `${path}/Symbol/Filigree/03/Symbol_Filigree_03_Orange.webm`,
                purple: `${path}/Symbol/Filigree/03/Symbol_Filigree_03_Purple.webm`,
                red: `${path}/Symbol/Filigree/03/Symbol_Filigree_03_Red.webm`,
                yellow: `${path}/Symbol/Filigree/03/Symbol_Filigree_03_Yellow.webm`,
                white: `${path}/Symbol/Filigree/03/Symbol_Filigree_03_White.webm`,
                bronze: `${path}/Symbol/Filigree/03/Symbol_Filigree_03_Bronze.webm`,
                gold: `${path}/Symbol/Filigree/03/Symbol_Filigree_03_Gold.webm`,
                iron: `${path}/Symbol/Filigree/03/Symbol_Filigree_03_Iron.webm`,
                rose_gold: `${path}/Symbol/Filigree/03/Symbol_Filigree_03_Rosegold.webm`,
                silver: `${path}/Symbol/Filigree/03/Symbol_Filigree_03_Silver.webm`,
            },
            '04': {
                _markers: {
                    loop: { start: 1250, end: 1500 }
                },
                blue: `${path}/Symbol/Filigree/04/Symbol_Filigree_04_Blue.webm`,
                green: `${path}/Symbol/Filigree/04/Symbol_Filigree_04_Green.webm`,
                orange: `${path}/Symbol/Filigree/04/Symbol_Filigree_04_Orange.webm`,
                purple: `${path}/Symbol/Filigree/04/Symbol_Filigree_04_Purple.webm`,
                red: `${path}/Symbol/Filigree/04/Symbol_Filigree_04_Red.webm`,
                yellow: `${path}/Symbol/Filigree/04/Symbol_Filigree_04_Yellow.webm`,
                white: `${path}/Symbol/Filigree/04/Symbol_Filigree_04_White.webm`,
                bronze: `${path}/Symbol/Filigree/04/Symbol_Filigree_04_Bronze.webm`,
                gold: `${path}/Symbol/Filigree/04/Symbol_Filigree_04_Gold.webm`,
                iron: `${path}/Symbol/Filigree/04/Symbol_Filigree_04_Iron.webm`,
                rose_gold: `${path}/Symbol/Filigree/04/Symbol_Filigree_04_Rosegold.webm`,
                silver: `${path}/Symbol/Filigree/04/Symbol_Filigree_04_Silver.webm`,
            },
            '05': {
                _markers: {
                    loop: { start: 1250, end: 1500 }
                },
                blue: `${path}/Symbol/Filigree/05/Symbol_Filigree_05_Blue.webm`,
                green: `${path}/Symbol/Filigree/05/Symbol_Filigree_05_Green.webm`,
                orange: `${path}/Symbol/Filigree/05/Symbol_Filigree_05_Orange.webm`,
                purple: `${path}/Symbol/Filigree/05/Symbol_Filigree_05_Purple.webm`,
                red: `${path}/Symbol/Filigree/05/Symbol_Filigree_05_Red.webm`,
                yellow: `${path}/Symbol/Filigree/05/Symbol_Filigree_05_Yellow.webm`,
                white: `${path}/Symbol/Filigree/05/Symbol_Filigree_05_White.webm`,
                bronze: `${path}/Symbol/Filigree/05/Symbol_Filigree_05_Bronze.webm`,
                gold: `${path}/Symbol/Filigree/05/Symbol_Filigree_05_Gold.webm`,
                iron: `${path}/Symbol/Filigree/05/Symbol_Filigree_05_Iron.webm`,
                rose_gold: `${path}/Symbol/Filigree/05/Symbol_Filigree_05_Rosegold.webm`,
                silver: `${path}/Symbol/Filigree/05/Symbol_Filigree_05_Silver.webm`,
            },
            '06': {
                _markers: {
                    loop: { start: 1500, end: 1750 }
                },
                blue: `${path}/Symbol/Filigree/06/Symbol_Filigree_06_Blue.webm`,
                green: `${path}/Symbol/Filigree/06/Symbol_Filigree_06_Green.webm`,
                orange: `${path}/Symbol/Filigree/06/Symbol_Filigree_06_Orange.webm`,
                purple: `${path}/Symbol/Filigree/06/Symbol_Filigree_06_Purple.webm`,
                red: `${path}/Symbol/Filigree/06/Symbol_Filigree_06_Red.webm`,
                yellow: `${path}/Symbol/Filigree/06/Symbol_Filigree_06_Yellow.webm`,
                white: `${path}/Symbol/Filigree/06/Symbol_Filigree_06_White.webm`,
                bronze: `${path}/Symbol/Filigree/06/Symbol_Filigree_06_Bronze.webm`,
                gold: `${path}/Symbol/Filigree/06/Symbol_Filigree_06_Gold.webm`,
                iron: `${path}/Symbol/Filigree/06/Symbol_Filigree_06_Iron.webm`,
                rose_gold: `${path}/Symbol/Filigree/06/Symbol_Filigree_06_Rosegold.webm`,
                silver: `${path}/Symbol/Filigree/06/Symbol_Filigree_06_Silver.webm`,
            },
        },
        skull: {
            poison: {
                _markers: {
                    loop: { start: 1033, end: 1967 }
                },
                green: `${path}/Symbol/Skull/Poison/Symbol_Skull_Poison_Green.webm`,
                purple: `${path}/Symbol/Skull/Poison/Symbol_Skull_Poison_Purple.webm`,
                red: `${path}/Symbol/Skull/Poison/Symbol_Skull_Poison_Red.webm`,
                teal: `${path}/Symbol/Skull/Poison/Symbol_Skull_Poison_Teal.webm`,
            },
        },
    };
    //--------------------
    //TEXTURE MASK
    //--------------------
    database.texture_mask = {
        energy: {
            '01': {
                blue: `${path}/Texture_Mask/Energy_Texture/Energy_Texture_01_Blue.webm`,
                green: `${path}/Texture_Mask/Energy_Texture/Energy_Texture_01_Green.webm`,
                orange: `${path}/Texture_Mask/Energy_Texture/Energy_Texture_01_Orange.webm`,
                purple: `${path}/Texture_Mask/Energy_Texture/Energy_Texture_01_Purple.webm`,
                red: `${path}/Texture_Mask/Energy_Texture/Energy_Texture_01_Red.webm`,
                white: `${path}/Texture_Mask/Energy_Texture/Energy_Texture_01_White.webm`,
                yellow: `${path}/Texture_Mask/Energy_Texture/Energy_Texture_01_Yellow.webm`,
            },           
        },
        glitter: {
            '01': {
                blue: {
                    full: `${path}/Texture_Mask/Glitter_Texture/Glitter_Texture_01_Blue.webm`,
                    particles_only: `${path}/Texture_Mask/Glitter_Texture/Glitter_Texture_01_Blue_Particles.webm`,
                },
                green: {
                    full: `${path}/Texture_Mask/Glitter_Texture/Glitter_Texture_01_Green.webm`,
                    particles_only: `${path}/Texture_Mask/Glitter_Texture/Glitter_Texture_01_Green_Particles.webm`,
                },
                orange: {
                    full: `${path}/Texture_Mask/Glitter_Texture/Glitter_Texture_01_Orange.webm`,
                    particles_only: `${path}/Texture_Mask/Glitter_Texture/Glitter_Texture_01_Orange_Particles.webm`,
                },
                purple: {
                    full: `${path}/Texture_Mask/Glitter_Texture/Glitter_Texture_01_Purple.webm`,
                    particles_only: `${path}/Texture_Mask/Glitter_Texture/Glitter_Texture_01_Purple_Particles.webm`,
                },
                red: {
                    full: `${path}/Texture_Mask/Glitter_Texture/Glitter_Texture_01_Red.webm`,
                    particles_only: `${path}/Texture_Mask/Glitter_Texture/Glitter_Texture_01_Red_Particles.webm`,
                },
                white: {
                    full: `${path}/Texture_Mask/Glitter_Texture/Glitter_Texture_01_White.webm`,
                    particles_only: `${path}/Texture_Mask/Glitter_Texture/Glitter_Texture_01_White_Particles.webm`,
                },
                yellow: {
                    full: `${path}/Texture_Mask/Glitter_Texture/Glitter_Texture_01_Yellow.webm`,
                    particles_only: `${path}/Texture_Mask/Glitter_Texture/Glitter_Texture_01_Yellow_Particles.webm`,
                },
                blue_white: {
                    full: `${path}/Texture_Mask/Glitter_Texture/Glitter_Texture_01_BlueWhite.webm`,
                },
                green_yellow: {
                    full: `${path}/Texture_Mask/Glitter_Texture/Glitter_Texture_01_GreenYellow.webm`,
                },
                purple_yellow: {
                    full: `${path}/Texture_Mask/Glitter_Texture/Glitter_Texture_01_PurpleYellow.webm`,
                },
            },
        },
        ink: {
            '01': {
                _markers: {
                    loop: { start: 3000, end: 6000 }
                },
                black: `${path}/Texture_Mask/Ink_Texture/Ink_Texture_01_Black.webm`,
            },
        },
        tile_base: {
            burn: {
                '01': {
                    fast: `${path}/Texture_Mask/Tile_Base/Burn/Tile_Base_Burn_01_Fast.webm`,
                    normal: `${path}/Texture_Mask/Tile_Base/Burn/Tile_Base_Burn_01_Normal.webm`,
                    slow: `${path}/Texture_Mask/Tile_Base/Burn/Tile_Base_Burn_01_Slow.webm`,
                },
                '02': {
                    fast: `${path}/Texture_Mask/Tile_Base/Burn/Tile_Base_Burn_02_Fast.webm`,
                    normal: `${path}/Texture_Mask/Tile_Base/Burn/Tile_Base_Burn_02_Normal.webm`,
                    slow: `${path}/Texture_Mask/Tile_Base/Burn/Tile_Base_Burn_02_Slow.webm`,
                },
                '03': {
                    fast: `${path}/Texture_Mask/Tile_Base/Burn/Tile_Base_Burn_03_Fast.webm`,
                    normal: `${path}/Texture_Mask/Tile_Base/Burn/Tile_Base_Burn_03_Normal.webm`,
                    slow: `${path}/Texture_Mask/Tile_Base/Burn/Tile_Base_Burn_03_Slow.webm`,
                },
            },
            flower: {
                '01': `${path}/Texture_Mask/Tile_Base/Flower/Tile_Base_Flower_01.webm`,
                '01_reversed': `${path}/Texture_Mask/Tile_Base/Flower/Tile_Base_Flower_01_Reversed.webm`,
            },
            leaves: {
                '01': `${path}/Texture_Mask/Tile_Base/Leaves/Tile_Base_Leaves_01.webm`,
                '01_reversed': `${path}/Texture_Mask/Tile_Base/Leaves/Tile_Base_Leaves_01_Reversed.webm`,
            },
            portal: {
                doorway: {
                    '01': {
                        center: {
                            one_shot: `${path}/Texture_Mask/Tile_Base/Portal/Doorway/01/Tile_Base_Portal_Doorway_01_Center_OneShot.webm`,
                            loop: `${path}/Texture_Mask/Tile_Base/Portal/Doorway/01/Tile_Base_Portal_Doorway_01_Center_Loop.webm`,
                        },
                        side: {
                            one_shot: `${path}/Texture_Mask/Tile_Base/Portal/Doorway/01/Tile_Base_Portal_Doorway_01_Side_OneShot.webm`,
                            loop: `${path}/Texture_Mask/Tile_Base/Portal/Doorway/01/Tile_Base_Portal_Doorway_01_Side_Loop.webm`,
                        },
                    },
                },
                generic: {
                    '01': {
                        center: {
                            one_shot: `${path}/Texture_Mask/Tile_Base/Portal/Generic/01/Tile_Base_Portal_Generic_01_Center_OneShot.webm`,
                            loop: `${path}/Texture_Mask/Tile_Base/Portal/Generic/01/Tile_Base_Portal_Generic_01_Center_Loop.webm`,
                        },
                        side: {
                            one_shot: `${path}/Texture_Mask/Tile_Base/Portal/Generic/01/Tile_Base_Portal_Generic_01_Side_OneShot.webm`,
                            loop: `${path}/Texture_Mask/Tile_Base/Portal/Generic/01/Tile_Base_Portal_Generic_01_Side_Loop.webm`,
                        },
                    },
                },
                tear: {
                    '01': {
                        center: {
                            one_shot: `${path}/Texture_Mask/Tile_Base/Portal/Tear/01/Tile_Base_Portal_Tear_01_Center_OneShot.webm`,
                            loop: `${path}/Texture_Mask/Tile_Base/Portal/Tear/01/Tile_Base_Portal_Tear_01_Center_Loop.webm`,
                        },
                        side: {
                            one_shot: `${path}/Texture_Mask/Tile_Base/Portal/Tear/01/Tile_Base_Portal_Tear_01_Side_OneShot.webm`,
                            loop: `${path}/Texture_Mask/Tile_Base/Portal/Tear/01/Tile_Base_Portal_Tear_01_Side_Loop.webm`,
                        },
                    },
                },
                warp: {
                    '01': {
                        center: {
                            one_shot:`${path}/Texture_Mask/Tile_Base/Portal/Warp/01/Tile_Base_Portal_Warp_01_Center_OneShot.webm`,
                            loop:  `${path}/Texture_Mask/Tile_Base/Portal/Warp/01/Tile_Base_Portal_Warp_01_Center_Loop.webm`,
                        },
                        side: {
                            one_shot:`${path}/Texture_Mask/Tile_Base/Portal/Warp/01/Tile_Base_Portal_Warp_01_Side_OneShot.webm`,
                            loop: `${path}/Texture_Mask/Tile_Base/Portal/Warp/01/Tile_Base_Portal_Warp_01_Side_Loop.webm`,
                        },
                    },
                },
                token: {
                    enter: {
                        '01': `${path}/Texture_Mask/Tile_Base/Portal/Token/Enter/01/Tile_Base_Portal_Token_Enter_01.webm`,
                    },
                },
            },
            shatter: {
                center: {
                    '01': `${path}/Texture_Mask/Tile_Base/Shatter/Tile_Base_Shatter_Center_01.webm`,
                },
                side: {
                    '01': `${path}/Texture_Mask/Tile_Base/Shatter/Tile_Base_Shatter_Side_01.webm`,
                },
            },
            smoke: {
                '01': `${path}/Texture_Mask/Tile_Base/Smoke/Tile_Base_Smoke_01.webm`,
            },
            tear: {
                '01': `${path}/Texture_Mask/Tile_Base/Tear/Tile_Base_Tear_01.webm`,
            },
        },
    };
    //--------------------
    //TRAIL
    //--------------------
    database.trail = {
        token: {
            generic: {
                _markers: {
                    loop: { start: 250, end: 750 }
                },
                '01': {
                    blue: `${path}/Trail/Token/Generic/Trail_Token_Generic_01_Blue.webm`,
                    green: `${path}/Trail/Token/Generic/Trail_Token_Generic_01_Green.webm`,
                    orange: `${path}/Trail/Token/Generic/Trail_Token_Generic_01_Orange.webm`,
                    purple: `${path}/Trail/Token/Generic/Trail_Token_Generic_01_Purple.webm`,
                    red: `${path}/Trail/Token/Generic/Trail_Token_Generic_01_Red.webm`,
                    yellow: `${path}/Trail/Token/Generic/Trail_Token_Generic_01_Yellow.webm`,
                    black: `${path}/Trail/Token/Generic/Trail_Token_Generic_01_Black.webm`,
                    white: `${path}/Trail/Token/Generic/Trail_Token_Generic_01_White.webm`,
                    rainbow: `${path}/Trail/Token/Generic/Trail_Token_Generic_01_Rainbow.webm`,
                },
                '02': {
                    blue: `${path}/Trail/Token/Generic/Trail_Token_Generic_02_Blue.webm`,
                    green: `${path}/Trail/Token/Generic/Trail_Token_Generic_02_Green.webm`,
                    orange: `${path}/Trail/Token/Generic/Trail_Token_Generic_02_Orange.webm`,
                    purple: `${path}/Trail/Token/Generic/Trail_Token_Generic_02_Purple.webm`,
                    red: `${path}/Trail/Token/Generic/Trail_Token_Generic_02_Red.webm`,
                    yellow: `${path}/Trail/Token/Generic/Trail_Token_Generic_02_Yellow.webm`,
                    black: `${path}/Trail/Token/Generic/Trail_Token_Generic_02_Black.webm`,
                    white: `${path}/Trail/Token/Generic/Trail_Token_Generic_02_White.webm`,
                    rainbow: `${path}/Trail/Token/Generic/Trail_Token_Generic_02_Rainbow.webm`,
                },
            },
            swimming: {
                '01': {
                    white: `${path}/Trail/Token/Swimming/Trail_Token_Swimming_01_White.webm`,
                },
                '02': {
                    white: `${path}/Trail/Token/Swimming/Trail_Token_Swimming_02_White.webm`,
                },
            },
        },
    };
    //--------------------
    //TWILIGHT
    //--------------------
    database.twilight = {
        circle: {
            shower: {
                '01': {
                    blue: {
                        radius_05ft: `${path}/Twilight/Circle/Shower/01/Twilight_Circle_Shower_01_Blue_05ft.webm`,
                        radius_10ft: `${path}/Twilight/Circle/Shower/01/Twilight_Circle_Shower_01_Blue_10ft.webm`,
                        radius_20ft: `${path}/Twilight/Circle/Shower/01/Twilight_Circle_Shower_01_Blue_20ft.webm`,
                    },
                    black: {
                        radius_05ft: `${path}/Twilight/Circle/Shower/01/Twilight_Circle_Shower_01_Black_05ft.webm`,
                        radius_10ft: `${path}/Twilight/Circle/Shower/01/Twilight_Circle_Shower_01_Black_10ft.webm`,
                        radius_20ft: `${path}/Twilight/Circle/Shower/01/Twilight_Circle_Shower_01_Black_20ft.webm`,
                    },
                },
            },
        },
        ranged: {
            '01': {
                _template: 'ranged',
                blue: {
                    '05ft': `${path}/Twilight/Ranged/01/Twilight_Ranged_01_Blue_05ft.webm`,
                    '15ft': `${path}/Twilight/Ranged/01/Twilight_Ranged_01_Blue_15ft.webm`,
                    '30ft': `${path}/Twilight/Ranged/01/Twilight_Ranged_01_Blue_30ft.webm`,
                    '60ft': `${path}/Twilight/Ranged/01/Twilight_Ranged_01_Blue_60ft.webm`,
                    '90ft': `${path}/Twilight/Ranged/01/Twilight_Ranged_01_Blue_90ft.webm`,
                },
                black: {
                    '05ft': `${path}/Twilight/Ranged/01/Twilight_Ranged_01_Black_05ft.webm`,
                    '15ft': `${path}/Twilight/Ranged/01/Twilight_Ranged_01_Black_15ft.webm`,
                    '30ft': `${path}/Twilight/Ranged/01/Twilight_Ranged_01_Black_30ft.webm`,
                    '60ft': `${path}/Twilight/Ranged/01/Twilight_Ranged_01_Black_60ft.webm`,
                    '90ft': `${path}/Twilight/Ranged/01/Twilight_Ranged_01_Black_90ft.webm`,
                },
            },    
        },
    };
    //--------------------
    //UI    
    //--------------------
    database.ui = {
        ability_check: {
            d20: {
                '01': {
                    roll: {
                        _markers: {
                            loop: { start: 1000, end: 1500 }    
                        },                          
                        blank: {
                            green: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Blank_Green.webm`,
                            red: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Blank_Red.webm`,
                            white: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Blank_White.webm`,
                        },
                        default: {
                            green: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Default_Green.webm`,
                            red: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Default_Red.webm`,
                            white: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Default_White.webm`,
                        },
                        exclamation_mark: {
                            green: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Exclamation_Mark_Green.webm`,
                            red: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Exclamation_Mark_Red.webm`,
                            white: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Exclamation_Mark_White.webm`,
                        },
                        fail: {
                            green: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Fail_Green.webm`,
                            red: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Fail_Red.webm`,
                            white: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Fail_White.webm`,
                        },
                        pass: {
                            green: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Pass_Green.webm`,
                            red: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Pass_Red.webm`,
                            white: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Pass_White.webm`,
                        },
                        skull: {
                            green: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Skull_Green.webm`,
                            red: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Skull_Red.webm`,
                            white: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Skull_White.webm`,
                        },
                        star: {
                            green: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Star_Green.webm`,
                            red: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Star_Red.webm`,
                            white: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Star_White.webm`,
                        },
                        strength: {
                            green: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Strength_Green.webm`,
                            red: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Strength_Red.webm`,
                            white: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Strength_White.webm`,
                        },
                        dexterity: {
                            green: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Dexterity_Green.webm`,
                            red: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Dexterity_Red.webm`,
                            white: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Dexterity_White.webm`,
                        },
                        constitution: {
                            green: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Constitution_Green.webm`,
                            red: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Constitution_Red.webm`,
                            white: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Constitution_White.webm`,
                        },
                        intelligence: {
                            green: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Intelligence_Green.webm`,
                            red: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Intelligence_Red.webm`,
                            white: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Intelligence_White.webm`,
                        },
                        wisdom: {
                            green: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Wisdom_Green.webm`,
                            red: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Wisdom_Red.webm`,
                            white: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Wisdom_White.webm`,
                        },
                        charisma: {
                            green: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Charisma_Green.webm`,
                            red: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Charisma_Red.webm`,
                            white: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Charisma_White.webm`,
                        },
                        fortitude: {
                            green: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Fortitude_Green.webm`,
                            red: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Fortitude_Red.webm`,
                            white: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Fortitude_White.webm`,
                        },
                        reflex: {
                            green: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Reflex_Green.webm`,
                            red: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Reflex_Red.webm`,
                            white: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Reflex_White.webm`,
                        },
                        will: {
                            green: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Will_Green.webm`,
                            red: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Will_Red.webm`,
                            white: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Roll_Will_White.webm`,
                        },
                    },
                    static: {
                        blank: {
                            green: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Blank_Green.webm`,
                            red: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Blank_Red.webm`,
                            white: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Blank_White.webm`,
                        },
                        default: {
                            green: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Default_Green.webm`,
                            red: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Default_Red.webm`,
                            white: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Default_White.webm`,
                        },
                        exclamation_mark: {
                            green: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Exclamation_Mark_Green.webm`,
                            red: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Exclamation_Mark_Red.webm`,
                            white: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Exclamation_Mark_White.webm`,
                        },
                        fail: {
                            green: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Fail_Green.webm`,
                            red: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Fail_Red.webm`,
                            white: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Fail_White.webm`,
                        },
                        pass: {
                            green: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Pass_Green.webm`,
                            red: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Pass_Red.webm`,
                            white: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Pass_White.webm`,
                        },
                        skull: {
                            green: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Skull_Green.webm`,
                            red: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Skull_Red.webm`,
                            white: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Skull_White.webm`,
                        },
                        star: {
                            green: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Star_Green.webm`,
                            red: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Star_Red.webm`,
                            white: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Star_White.webm`,
                        },
                        strength: {
                            green: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Strength_Green.webm`,
                            red: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Strength_Red.webm`,
                            white: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Strength_White.webm`,
                        },
                        dexterity: {
                            green: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Dexterity_Green.webm`,
                            red: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Dexterity_Red.webm`,
                            white: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Dexterity_White.webm`,
                        },
                        constitution: {
                            green: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Constitution_Green.webm`,
                            red: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Constitution_Red.webm`,
                            white: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Constitution_White.webm`,
                        },
                        intelligence: {
                            green: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Intelligence_Green.webm`,
                            red: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Intelligence_Red.webm`,
                            white: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Intelligence_White.webm`,
                        },
                        wisdom: {
                            green: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Wisdom_Green.webm`,
                            red: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Wisdom_Red.webm`,
                            white: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Wisdom_White.webm`,
                        },
                        charisma: {
                            green: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Charisma_Green.webm`,
                            red: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Charisma_Red.webm`,
                            white: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Charisma_White.webm`,
                        },
                        fortitude: {
                            green: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Fortitude_Green.webm`,
                            red: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Fortitude_Red.webm`,
                            white: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Fortitude_White.webm`,
                        },
                        reflex: {
                            green: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Reflex_Green.webm`,
                            red: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Reflex_Red.webm`,
                            white: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Reflex_White.webm`,
                        },
                        will: {
                            green: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Will_Green.webm`,
                            red: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Will_Red.webm`,
                            white: `${path}/UI/Ability_Check/D20/01/UI_Ability_Check_D20_01_Static_Will_White.webm`,
                        },
                    },                    
                },
            },
        },
        title_bar: {
            filigree: {
                '01': {
                    _markers: {
                        loop: { start: 1500, end: 1500 }
                    },
                    blue: `${path}/UI/Title_Bar/Filigree/01/UI_Title_Bar_Filigree_01_Blue.webm`,
                    green: `${path}/UI/Title_Bar/Filigree/01/UI_Title_Bar_Filigree_01_Green.webm`,
                    orange: `${path}/UI/Title_Bar/Filigree/01/UI_Title_Bar_Filigree_01_Orange.webm`,
                    purple: `${path}/UI/Title_Bar/Filigree/01/UI_Title_Bar_Filigree_01_Purple.webm`,
                    red: `${path}/UI/Title_Bar/Filigree/01/UI_Title_Bar_Filigree_01_Red.webm`,
                    yellow: `${path}/UI/Title_Bar/Filigree/01/UI_Title_Bar_Filigree_01_Yellow.webm`,
                    white: `${path}/UI/Title_Bar/Filigree/01/UI_Title_Bar_Filigree_01_White.webm`,
                    bronze: `${path}/UI/Title_Bar/Filigree/01/UI_Title_Bar_Filigree_01_Bronze.webm`,
                    gold: `${path}/UI/Title_Bar/Filigree/01/UI_Title_Bar_Filigree_01_Gold.webm`,
                    iron: `${path}/UI/Title_Bar/Filigree/01/UI_Title_Bar_Filigree_01_Iron.webm`,
                    rose_gold: `${path}/UI/Title_Bar/Filigree/01/UI_Title_Bar_Filigree_01_Rosegold.webm`,
                    silver: `${path}/UI/Title_Bar/Filigree/01/UI_Title_Bar_Filigree_01_Silver.webm`,
                },
                '02': {
                    _markers: {
                        loop: { start: 1500, end: 1500 }
                    },
                    blue: `${path}/UI/Title_Bar/Filigree/02/UI_Title_Bar_Filigree_02_Blue.webm`,
                    green: `${path}/UI/Title_Bar/Filigree/02/UI_Title_Bar_Filigree_02_Green.webm`,
                    orange: `${path}/UI/Title_Bar/Filigree/02/UI_Title_Bar_Filigree_02_Orange.webm`,
                    purple: `${path}/UI/Title_Bar/Filigree/02/UI_Title_Bar_Filigree_02_Purple.webm`,
                    red: `${path}/UI/Title_Bar/Filigree/02/UI_Title_Bar_Filigree_02_Red.webm`,
                    yellow: `${path}/UI/Title_Bar/Filigree/02/UI_Title_Bar_Filigree_02_Yellow.webm`,
                    white: `${path}/UI/Title_Bar/Filigree/02/UI_Title_Bar_Filigree_02_White.webm`,
                    bronze: `${path}/UI/Title_Bar/Filigree/02/UI_Title_Bar_Filigree_02_Bronze.webm`,
                    gold: `${path}/UI/Title_Bar/Filigree/02/UI_Title_Bar_Filigree_02_Gold.webm`,
                    iron: `${path}/UI/Title_Bar/Filigree/02/UI_Title_Bar_Filigree_02_Iron.webm`,
                    rose_gold: `${path}/UI/Title_Bar/Filigree/02/UI_Title_Bar_Filigree_02_Rosegold.webm`,
                    silver: `${path}/UI/Title_Bar/Filigree/02/UI_Title_Bar_Filigree_02_Silver.webm`,
                }
            },
        },
    };
    //--------------------
    //VELOCITY 
    //--------------------
    database.velocity = {
        '01': {
            white: `${path}/Velocity/Velocity_01_White.webm`,
        },
        '02': {
            _markers: {
                loop: { start: 500, end: 1500 }
            },            
            white: `${path}/Velocity/Velocity_02_White.webm`,
        },
    };
    //--------------------
    //VOID
    //--------------------
    database.void = {
        '01': {
            purple: `${path}/Void/01/Void_01_Purple.webm`,
            red: `${path}/Void/01/Void_01_Red.webm`,
            yellow: `${path}/Void/01/Void_01_Yellow.webm`,
        },
        circle: {
            '01': {
                purple: `${path}/Void/Circle/01/Void_Circle_01_Purple.webm`,
                red: `${path}/Void/Circle/01/Void_Circle_01_Red.webm`,
                yellow: `${path}/Void/Circle/01/Void_Circle_01_Yellow.webm`,
            },
            '02': {
                _markers: {
                    loop: { start: 1000, end: 4000 },
                },
                purple: `${path}/Void/Circle/02/Void_Circle_02_Purple.webm`,
                red: `${path}/Void/Circle/02/Void_Circle_02_Red.webm`,
                yellow: `${path}/Void/Circle/02/Void_Circle_02_Yellow.webm`,
            },
            '03': {              
                purple: `${path}/Void/Circle/03/Void_Circle_03_Purple.webm`,
                red: `${path}/Void/Circle/03/Void_Circle_03_Red.webm`,
                yellow: `${path}/Void/Circle/03/Void_Circle_03_Yellow.webm`,
            },
        },
        ranged: {
            '01': {
                _template: 'ranged_02',
                purple: {
                        '05ft': `${path}/Void/Ranged/01/Void_Ranged_01_Purple_05ft.webm`,
                        '15ft': `${path}/Void/Ranged/01/Void_Ranged_01_Purple_15ft.webm`,
                        '30ft': `${path}/Void/Ranged/01/Void_Ranged_01_Purple_30ft.webm`,
                        '60ft': `${path}/Void/Ranged/01/Void_Ranged_01_Purple_60ft.webm`,
                        '90ft': `${path}/Void/Ranged/01/Void_Ranged_01_Purple_90ft.webm`,
                },
                red: {
                        '05ft': `${path}/Void/Ranged/01/Void_Ranged_01_Red_05ft.webm`,
                        '15ft': `${path}/Void/Ranged/01/Void_Ranged_01_Red_15ft.webm`,
                        '30ft': `${path}/Void/Ranged/01/Void_Ranged_01_Red_30ft.webm`,
                        '60ft': `${path}/Void/Ranged/01/Void_Ranged_01_Red_60ft.webm`,
                        '90ft': `${path}/Void/Ranged/01/Void_Ranged_01_Red_90ft.webm`,
                },
                yellow: {
                        '05ft': `${path}/Void/Ranged/01/Void_Ranged_01_Yellow_05ft.webm`,
                        '15ft': `${path}/Void/Ranged/01/Void_Ranged_01_Yellow_15ft.webm`,
                        '30ft': `${path}/Void/Ranged/01/Void_Ranged_01_Yellow_30ft.webm`,
                        '60ft': `${path}/Void/Ranged/01/Void_Ranged_01_Yellow_60ft.webm`,
                        '90ft': `${path}/Void/Ranged/01/Void_Ranged_01_Yellow_90ft.webm`,
                },    
            },
            '02': {
                _template: 'ranged_02',
                _markers: {
                    loop: { start: 1000, end: 1750 },
                },    
                purple: {
                    '05ft': `${path}/Void/Ranged/02/Void_Ranged_02_Purple_05ft.webm`,
                    '15ft': `${path}/Void/Ranged/02/Void_Ranged_02_Purple_15ft.webm`,
                    '30ft': `${path}/Void/Ranged/02/Void_Ranged_02_Purple_30ft.webm`,
                    '60ft': `${path}/Void/Ranged/02/Void_Ranged_02_Purple_60ft.webm`,
                    '90ft': `${path}/Void/Ranged/02/Void_Ranged_02_Purple_90ft.webm`,
                },
                red: {
                    '05ft': `${path}/Void/Ranged/02/Void_Ranged_02_Red_05ft.webm`,
                    '15ft': `${path}/Void/Ranged/02/Void_Ranged_02_Red_15ft.webm`,
                    '30ft': `${path}/Void/Ranged/02/Void_Ranged_02_Red_30ft.webm`,
                    '60ft': `${path}/Void/Ranged/02/Void_Ranged_02_Red_60ft.webm`,
                    '90ft': `${path}/Void/Ranged/02/Void_Ranged_02_Red_90ft.webm`,
                },
                yellow: {
                    '05ft': `${path}/Void/Ranged/02/Void_Ranged_02_Yellow_05ft.webm`,
                    '15ft': `${path}/Void/Ranged/02/Void_Ranged_02_Yellow_15ft.webm`,
                    '30ft': `${path}/Void/Ranged/02/Void_Ranged_02_Yellow_30ft.webm`,
                    '60ft': `${path}/Void/Ranged/02/Void_Ranged_02_Yellow_60ft.webm`,
                    '90ft': `${path}/Void/Ranged/02/Void_Ranged_02_Yellow_90ft.webm`,
                },
            },
        },
        token: {
            '01': {
                purple: {
                    single: `${path}/Void/Token/01/Void_Token_01_Purple_Single.webm`,
                    few: `${path}/Void/Token/01/Void_Token_01_Purple_Few.webm`,
                },
                red: {
                    single: `${path}/Void/Token/01/Void_Token_01_Red_Single.webm`,
                    few: `${path}/Void/Token/01/Void_Token_01_Red_Few.webm`,
                },
                yellow: {
                    single: `${path}/Void/Token/01/Void_Token_01_Yellow_Single.webm`,
                    few: `${path}/Void/Token/01/Void_Token_01_Yellow_Few.webm`,
                },
            },
            '02': {
                purple: {
                    single: `${path}/Void/Token/02/Void_Token_02_Purple_Single.webm`,
                    few: `${path}/Void/Token/02/Void_Token_02_Purple_Few.webm`,
                },
                red: {
                    single: `${path}/Void/Token/02/Void_Token_02_Red_Single.webm`,
                    few: `${path}/Void/Token/02/Void_Token_02_Red_Few.webm`,
                },
                yellow: {
                    single: `${path}/Void/Token/02/Void_Token_02_Yellow_Single.webm`,
                    few: `${path}/Void/Token/02/Void_Token_02_Yellow_Few.webm`,
                },
            },
            '03': {
                purple: {
                    single: `${path}/Void/Token/03/Void_Token_03_Purple_Single.webm`,
                    few: `${path}/Void/Token/03/Void_Token_03_Purple_Few.webm`,
                },
                red: {
                    single: `${path}/Void/Token/03/Void_Token_03_Red_Single.webm`,
                    few: `${path}/Void/Token/03/Void_Token_03_Red_Few.webm`,
                },
                yellow: {
                    single: `${path}/Void/Token/03/Void_Token_03_Yellow_Single.webm`,
                    few: `${path}/Void/Token/03/Void_Token_03_Yellow_Few.webm`,
                },
            },
        },
    };
    //--------------------
    //WEB
    //--------------------
    database.web = {
        circle: {
            '01': {
                _markers: {
                    loop: { start: 1750, end: 1750 },
                    forcedEnd: 1750,                       
                },                  
                physical: {
                    green: {
                        'radius_10ft': `${path}/Web/Circle/01/Physical/Web_Circle_01_Physical_Green_10ft.webm`,
                        'radius_20ft': `${path}/Web/Circle/01/Physical/Web_Circle_01_Physical_Green_20ft.webm`,
                        'radius_30ft': `${path}/Web/Circle/01/Physical/Web_Circle_01_Physical_Green_30ft.webm`,
                    },
                    red: {
                        'radius_10ft': `${path}/Web/Circle/01/Physical/Web_Circle_01_Physical_Red_10ft.webm`,
                        'radius_20ft': `${path}/Web/Circle/01/Physical/Web_Circle_01_Physical_Red_20ft.webm`,
                        'radius_30ft': `${path}/Web/Circle/01/Physical/Web_Circle_01_Physical_Red_30ft.webm`,
                    },
                    tan: {
                        'radius_10ft': `${path}/Web/Circle/01/Physical/Web_Circle_01_Physical_Tan_10ft.webm`,
                        'radius_20ft': `${path}/Web/Circle/01/Physical/Web_Circle_01_Physical_Tan_20ft.webm`,
                        'radius_30ft': `${path}/Web/Circle/01/Physical/Web_Circle_01_Physical_Tan_30ft.webm`,
                    },
                    white: {
                        'radius_10ft': `${path}/Web/Circle/01/Physical/Web_Circle_01_Physical_White_10ft.webm`,
                        'radius_20ft': `${path}/Web/Circle/01/Physical/Web_Circle_01_Physical_White_20ft.webm`,
                        'radius_30ft': `${path}/Web/Circle/01/Physical/Web_Circle_01_Physical_White_30ft.webm`
                    },
                },
                transparent: {
                    green: {
                        'radius_10ft': `${path}/Web/Circle/01/Transparent/Web_Circle_01_Transparent_Green_10ft.webm`,
                        'radius_20ft': `${path}/Web/Circle/01/Transparent/Web_Circle_01_Transparent_Green_20ft.webm`,
                        'radius_30ft': `${path}/Web/Circle/01/Transparent/Web_Circle_01_Transparent_Green_30ft.webm`
                    },
                    red: {
                        'radius_10ft': `${path}/Web/Circle/01/Transparent/Web_Circle_01_Transparent_Red_10ft.webm`,
                        'radius_20ft': `${path}/Web/Circle/01/Transparent/Web_Circle_01_Transparent_Red_20ft.webm`,
                        'radius_30ft': `${path}/Web/Circle/01/Transparent/Web_Circle_01_Transparent_Red_30ft.webm`
                    },
                    tan: {
                        'radius_10ft': `${path}/Web/Circle/01/Transparent/Web_Circle_01_Transparent_Tan_10ft.webm`,
                        'radius_20ft': `${path}/Web/Circle/01/Transparent/Web_Circle_01_Transparent_Tan_20ft.webm`,
                        'radius_30ft': `${path}/Web/Circle/01/Transparent/Web_Circle_01_Transparent_Tan_30ft.webm`
                    },
                    white: {
                        'radius_10ft': `${path}/Web/Circle/01/Transparent/Web_Circle_01_Transparent_White_10ft.webm`,
                        'radius_20ft': `${path}/Web/Circle/01/Transparent/Web_Circle_01_Transparent_White_20ft.webm`,
                        'radius_30ft': `${path}/Web/Circle/01/Transparent/Web_Circle_01_Transparent_White_30ft.webm`
                    },
                },
            },
        },
        cone: {
            thin: {
                _template: 'cone',
                _markers: {
                    loop: { start: 1000, end: 1000 },
                    forcedEnd: 1000,                       
                },  
                physical: {
                    green: {
                        '15ft': `${path}/Web/Cone/Thin/Physical/Web_Cone_Thin_Physical_Green_15ft.webm`,
                        '30ft': `${path}/Web/Cone/Thin/Physical/Web_Cone_Thin_Physical_Green_30ft.webm`,
                        '60ft': `${path}/Web/Cone/Thin/Physical/Web_Cone_Thin_Physical_Green_60ft.webm`,
                        '90ft': `${path}/Web/Cone/Thin/Physical/Web_Cone_Thin_Physical_Green_90ft.webm`,
                    },
                    red: {
                        '15ft': `${path}/Web/Cone/Thin/Physical/Web_Cone_Thin_Physical_Red_15ft.webm`,
                        '30ft': `${path}/Web/Cone/Thin/Physical/Web_Cone_Thin_Physical_Red_30ft.webm`,
                        '60ft': `${path}/Web/Cone/Thin/Physical/Web_Cone_Thin_Physical_Red_60ft.webm`,
                        '90ft': `${path}/Web/Cone/Thin/Physical/Web_Cone_Thin_Physical_Red_90ft.webm`,
                    },
                    tan: {
                        '15ft': `${path}/Web/Cone/Thin/Physical/Web_Cone_Thin_Physical_Tan_15ft.webm`,
                        '30ft': `${path}/Web/Cone/Thin/Physical/Web_Cone_Thin_Physical_Tan_30ft.webm`,
                        '60ft': `${path}/Web/Cone/Thin/Physical/Web_Cone_Thin_Physical_Tan_60ft.webm`,
                        '90ft': `${path}/Web/Cone/Thin/Physical/Web_Cone_Thin_Physical_Tan_90ft.webm`,
                    },
                    white: {
                        '15ft': `${path}/Web/Cone/Thin/Physical/Web_Cone_Thin_Physical_White_15ft.webm`,
                        '30ft': `${path}/Web/Cone/Thin/Physical/Web_Cone_Thin_Physical_White_30ft.webm`,
                        '60ft': `${path}/Web/Cone/Thin/Physical/Web_Cone_Thin_Physical_White_60ft.webm`,
                        '90ft': `${path}/Web/Cone/Thin/Physical/Web_Cone_Thin_Physical_White_90ft.webm`,
                    },
                },
                transparent: {
                    green: {
                        '15ft': `${path}/Web/Cone/Thin/Transparent/Web_Cone_Thin_Transparent_Green_15ft.webm`,
                        '30ft': `${path}/Web/Cone/Thin/Transparent/Web_Cone_Thin_Transparent_Green_30ft.webm`,
                        '60ft': `${path}/Web/Cone/Thin/Transparent/Web_Cone_Thin_Transparent_Green_60ft.webm`,
                        '90ft': `${path}/Web/Cone/Thin/Transparent/Web_Cone_Thin_Transparent_Green_90ft.webm`,
                    },
                    red: {
                        '15ft': `${path}/Web/Cone/Thin/Transparent/Web_Cone_Thin_Transparent_Red_15ft.webm`,
                        '30ft': `${path}/Web/Cone/Thin/Transparent/Web_Cone_Thin_Transparent_Red_30ft.webm`,
                        '60ft': `${path}/Web/Cone/Thin/Transparent/Web_Cone_Thin_Transparent_Red_60ft.webm`,
                        '90ft': `${path}/Web/Cone/Thin/Transparent/Web_Cone_Thin_Transparent_Red_90ft.webm`,
                    },
                    tan: {
                        '15ft': `${path}/Web/Cone/Thin/Transparent/Web_Cone_Thin_Transparent_Tan_15ft.webm`,
                        '30ft': `${path}/Web/Cone/Thin/Transparent/Web_Cone_Thin_Transparent_Tan_30ft.webm`,
                        '60ft': `${path}/Web/Cone/Thin/Transparent/Web_Cone_Thin_Transparent_Tan_60ft.webm`,
                        '90ft': `${path}/Web/Cone/Thin/Transparent/Web_Cone_Thin_Transparent_Tan_90ft.webm`,
                    },
                    white: {
                        '15ft': `${path}/Web/Cone/Thin/Transparent/Web_Cone_Thin_Transparent_White_15ft.webm`,
                        '30ft': `${path}/Web/Cone/Thin/Transparent/Web_Cone_Thin_Transparent_White_30ft.webm`,
                        '60ft': `${path}/Web/Cone/Thin/Transparent/Web_Cone_Thin_Transparent_White_60ft.webm`,
                        '90ft': `${path}/Web/Cone/Thin/Transparent/Web_Cone_Thin_Transparent_White_90ft.webm`,
                    },
                },
            },
            wide: {
                _template: 'cone',
                _markers: {
                    loop: { start: 1000, end: 1000 },
                    forcedEnd: 1000,
                },
                physical: {
                    green: {
                        '15ft': `${path}/Web/Cone/Wide/Physical/Web_Cone_Wide_Physical_Green_15ft.webm`,
                        '30ft': `${path}/Web/Cone/Wide/Physical/Web_Cone_Wide_Physical_Green_30ft.webm`,
                        '60ft': `${path}/Web/Cone/Wide/Physical/Web_Cone_Wide_Physical_Green_60ft.webm`,
                        '90ft': `${path}/Web/Cone/Wide/Physical/Web_Cone_Wide_Physical_Green_90ft.webm`,
                    },
                    red: {
                        '15ft': `${path}/Web/Cone/Wide/Physical/Web_Cone_Wide_Physical_Red_15ft.webm`,
                        '30ft': `${path}/Web/Cone/Wide/Physical/Web_Cone_Wide_Physical_Red_30ft.webm`,
                        '60ft': `${path}/Web/Cone/Wide/Physical/Web_Cone_Wide_Physical_Red_60ft.webm`,
                        '90ft': `${path}/Web/Cone/Wide/Physical/Web_Cone_Wide_Physical_Red_90ft.webm`,
                    },
                    tan: {
                        '15ft': `${path}/Web/Cone/Wide/Physical/Web_Cone_Wide_Physical_Tan_15ft.webm`,
                        '30ft': `${path}/Web/Cone/Wide/Physical/Web_Cone_Wide_Physical_Tan_30ft.webm`,
                        '60ft': `${path}/Web/Cone/Wide/Physical/Web_Cone_Wide_Physical_Tan_60ft.webm`,
                        '90ft': `${path}/Web/Cone/Wide/Physical/Web_Cone_Wide_Physical_Tan_90ft.webm`,
                    },
                    white: {
                        '15ft': `${path}/Web/Cone/Wide/Physical/Web_Cone_Wide_Physical_White_15ft.webm`,
                        '30ft': `${path}/Web/Cone/Wide/Physical/Web_Cone_Wide_Physical_White_30ft.webm`,
                        '60ft': `${path}/Web/Cone/Wide/Physical/Web_Cone_Wide_Physical_White_60ft.webm`,
                        '90ft': `${path}/Web/Cone/Wide/Physical/Web_Cone_Wide_Physical_White_90ft.webm`,
                    },
                },
                transparent: {
                    green: {
                        '15ft': `${path}/Web/Cone/Wide/Transparent/Web_Cone_Wide_Transparent_Green_15ft.webm`,
                        '30ft': `${path}/Web/Cone/Wide/Transparent/Web_Cone_Wide_Transparent_Green_30ft.webm`,
                        '60ft': `${path}/Web/Cone/Wide/Transparent/Web_Cone_Wide_Transparent_Green_60ft.webm`,
                        '90ft': `${path}/Web/Cone/Wide/Transparent/Web_Cone_Wide_Transparent_Green_90ft.webm`,
                    },
                    red: {
                        '15ft': `${path}/Web/Cone/Wide/Transparent/Web_Cone_Wide_Transparent_Red_15ft.webm`,
                        '30ft': `${path}/Web/Cone/Wide/Transparent/Web_Cone_Wide_Transparent_Red_30ft.webm`,
                        '60ft': `${path}/Web/Cone/Wide/Transparent/Web_Cone_Wide_Transparent_Red_60ft.webm`,
                        '90ft': `${path}/Web/Cone/Wide/Transparent/Web_Cone_Wide_Transparent_Red_90ft.webm`,
                    },
                    tan: {
                        '15ft': `${path}/Web/Cone/Wide/Transparent/Web_Cone_Wide_Transparent_Tan_15ft.webm`,
                        '30ft': `${path}/Web/Cone/Wide/Transparent/Web_Cone_Wide_Transparent_Tan_30ft.webm`,
                        '60ft': `${path}/Web/Cone/Wide/Transparent/Web_Cone_Wide_Transparent_Tan_60ft.webm`,
                        '90ft': `${path}/Web/Cone/Wide/Transparent/Web_Cone_Wide_Transparent_Tan_90ft.webm`,
                    },
                    white: {
                        '15ft': `${path}/Web/Cone/Wide/Transparent/Web_Cone_Wide_Transparent_White_15ft.webm`,
                        '30ft': `${path}/Web/Cone/Wide/Transparent/Web_Cone_Wide_Transparent_White_30ft.webm`,
                        '60ft': `${path}/Web/Cone/Wide/Transparent/Web_Cone_Wide_Transparent_White_60ft.webm`,
                        '90ft': `${path}/Web/Cone/Wide/Transparent/Web_Cone_Wide_Transparent_White_90ft.webm`,
                    },
                },
            },
        },
        ranged: {
            '01': {
                _template: 'ranged',
                green: {
                    '05ft': `${path}/Web/Ranged/01/Web_Ranged_01_Green_05ft.webm`,
                    '15ft': `${path}/Web/Ranged/01/Web_Ranged_01_Green_15ft.webm`,
                    '30ft': `${path}/Web/Ranged/01/Web_Ranged_01_Green_30ft.webm`,
                    '60ft': `${path}/Web/Ranged/01/Web_Ranged_01_Green_60ft.webm`,
                    '90ft': `${path}/Web/Ranged/01/Web_Ranged_01_Green_90ft.webm`,
                },
                red: {
                    '05ft': `${path}/Web/Ranged/01/Web_Ranged_01_Red_05ft.webm`,
                    '15ft': `${path}/Web/Ranged/01/Web_Ranged_01_Red_15ft.webm`,
                    '30ft': `${path}/Web/Ranged/01/Web_Ranged_01_Red_30ft.webm`,
                    '60ft': `${path}/Web/Ranged/01/Web_Ranged_01_Red_60ft.webm`,
                    '90ft': `${path}/Web/Ranged/01/Web_Ranged_01_Red_90ft.webm`,
                },
                tan: {
                    '05ft': `${path}/Web/Ranged/01/Web_Ranged_01_Tan_05ft.webm`,
                    '15ft': `${path}/Web/Ranged/01/Web_Ranged_01_Tan_15ft.webm`,
                    '30ft': `${path}/Web/Ranged/01/Web_Ranged_01_Tan_30ft.webm`,
                    '60ft': `${path}/Web/Ranged/01/Web_Ranged_01_Tan_60ft.webm`,
                    '90ft': `${path}/Web/Ranged/01/Web_Ranged_01_Tan_90ft.webm`,
                },
                white: {
                    '05ft': `${path}/Web/Ranged/01/Web_Ranged_01_White_05ft.webm`,
                    '15ft': `${path}/Web/Ranged/01/Web_Ranged_01_White_15ft.webm`,
                    '30ft': `${path}/Web/Ranged/01/Web_Ranged_01_White_30ft.webm`,
                    '60ft': `${path}/Web/Ranged/01/Web_Ranged_01_White_60ft.webm`,
                    '90ft': `${path}/Web/Ranged/01/Web_Ranged_01_White_90ft.webm`,
                },
            },
            '02': {
                _template: 'ray_01',
                _markers: {
                    loop: { start: 750, end: 750 },
                    forcedEnd: 750,                       
                },  
                latch: {
                    green: {
                        '05ft': `${path}/Web/Ranged/02/Web_Ranged_02_Latch_Green_05ft.webm`,
                        '15ft': `${path}/Web/Ranged/02/Web_Ranged_02_Latch_Green_15ft.webm`,
                        '30ft': `${path}/Web/Ranged/02/Web_Ranged_02_Latch_Green_30ft.webm`,
                        '60ft': `${path}/Web/Ranged/02/Web_Ranged_02_Latch_Green_60ft.webm`,
                        '90ft': `${path}/Web/Ranged/02/Web_Ranged_02_Latch_Green_90ft.webm`,
                    },
                    red: {
                        '05ft': `${path}/Web/Ranged/02/Web_Ranged_02_Latch_Red_05ft.webm`,
                        '15ft': `${path}/Web/Ranged/02/Web_Ranged_02_Latch_Red_15ft.webm`,
                        '30ft': `${path}/Web/Ranged/02/Web_Ranged_02_Latch_Red_30ft.webm`,
                        '60ft': `${path}/Web/Ranged/02/Web_Ranged_02_Latch_Red_60ft.webm`,
                        '90ft': `${path}/Web/Ranged/02/Web_Ranged_02_Latch_Red_90ft.webm`,
                    },
                    tan: {
                        '05ft': `${path}/Web/Ranged/02/Web_Ranged_02_Latch_Tan_05ft.webm`,
                        '15ft': `${path}/Web/Ranged/02/Web_Ranged_02_Latch_Tan_15ft.webm`,
                        '30ft': `${path}/Web/Ranged/02/Web_Ranged_02_Latch_Tan_30ft.webm`,
                        '60ft': `${path}/Web/Ranged/02/Web_Ranged_02_Latch_Tan_60ft.webm`,
                        '90ft': `${path}/Web/Ranged/02/Web_Ranged_02_Latch_Tan_90ft.webm`,

                    },
                    white: {
                        '05ft': `${path}/Web/Ranged/02/Web_Ranged_02_Latch_White_05ft.webm`,
                        '15ft': `${path}/Web/Ranged/02/Web_Ranged_02_Latch_White_15ft.webm`,
                        '30ft': `${path}/Web/Ranged/02/Web_Ranged_02_Latch_White_30ft.webm`,
                        '60ft': `${path}/Web/Ranged/02/Web_Ranged_02_Latch_White_60ft.webm`,
                        '90ft': `${path}/Web/Ranged/02/Web_Ranged_02_Latch_White_90ft.webm`,
                    },
                },
                normal: {
                    green: {
                        '05ft': `${path}/Web/Ranged/02/Web_Ranged_02_Normal_Green_05ft.webm`,
                        '15ft': `${path}/Web/Ranged/02/Web_Ranged_02_Normal_Green_15ft.webm`,
                        '30ft': `${path}/Web/Ranged/02/Web_Ranged_02_Normal_Green_30ft.webm`,
                        '60ft': `${path}/Web/Ranged/02/Web_Ranged_02_Normal_Green_60ft.webm`,
                        '90ft': `${path}/Web/Ranged/02/Web_Ranged_02_Normal_Green_90ft.webm`,
                    },
                    red: {
                        '05ft': `${path}/Web/Ranged/02/Web_Ranged_02_Normal_Red_05ft.webm`,
                        '15ft': `${path}/Web/Ranged/02/Web_Ranged_02_Normal_Red_15ft.webm`,
                        '30ft': `${path}/Web/Ranged/02/Web_Ranged_02_Normal_Red_30ft.webm`,
                        '60ft': `${path}/Web/Ranged/02/Web_Ranged_02_Normal_Red_60ft.webm`,
                        '90ft': `${path}/Web/Ranged/02/Web_Ranged_02_Normal_Red_90ft.webm`,
                    },
                    tan: {
                        '05ft': `${path}/Web/Ranged/02/Web_Ranged_02_Normal_Tan_05ft.webm`,
                        '15ft': `${path}/Web/Ranged/02/Web_Ranged_02_Normal_Tan_15ft.webm`,
                        '30ft': `${path}/Web/Ranged/02/Web_Ranged_02_Normal_Tan_30ft.webm`,
                        '60ft': `${path}/Web/Ranged/02/Web_Ranged_02_Normal_Tan_60ft.webm`,
                        '90ft': `${path}/Web/Ranged/02/Web_Ranged_02_Normal_Tan_90ft.webm`,
                    },
                    white: {
                        '05ft': `${path}/Web/Ranged/02/Web_Ranged_02_Normal_White_05ft.webm`,
                        '15ft': `${path}/Web/Ranged/02/Web_Ranged_02_Normal_White_15ft.webm`,
                        '30ft': `${path}/Web/Ranged/02/Web_Ranged_02_Normal_White_30ft.webm`,
                        '60ft': `${path}/Web/Ranged/02/Web_Ranged_02_Normal_White_60ft.webm`,
                        '90ft': `${path}/Web/Ranged/02/Web_Ranged_02_Normal_White_90ft.webm`,
                    },
                },
            },
        },
        rectangle: {
            '01': {
                _markers: {
                    loop: { start: 1750, end: 1750 },
                    forcedEnd: 1750,                       
                },    
                physical: {
                    green: {
                        '05x05ft': `${path}/Web/Rectangle/01/Physical/Web_Rectangle_01_Physical_Green_05x05ft.webm`,
                        '10x10ft': `${path}/Web/Rectangle/01/Physical/Web_Rectangle_01_Physical_Green_10x10ft.webm`,
                        '20x20ft': `${path}/Web/Rectangle/01/Physical/Web_Rectangle_01_Physical_Green_20x20ft.webm`,
                    },
                    red: {
                        '05x05ft': `${path}/Web/Rectangle/01/Physical/Web_Rectangle_01_Physical_Red_05x05ft.webm`,
                        '10x10ft': `${path}/Web/Rectangle/01/Physical/Web_Rectangle_01_Physical_Red_10x10ft.webm`,
                        '20x20ft': `${path}/Web/Rectangle/01/Physical/Web_Rectangle_01_Physical_Red_20x20ft.webm`,
                    },
                    tan: {
                        '05x05ft': `${path}/Web/Rectangle/01/Physical/Web_Rectangle_01_Physical_Tan_05x05ft.webm`,
                        '10x10ft': `${path}/Web/Rectangle/01/Physical/Web_Rectangle_01_Physical_Tan_10x10ft.webm`,
                        '20x20ft': `${path}/Web/Rectangle/01/Physical/Web_Rectangle_01_Physical_Tan_20x20ft.webm`,
                    },
                    white: {
                        '05x05ft': `${path}/Web/Rectangle/01/Physical/Web_Rectangle_01_Physical_White_05x05ft.webm`,
                        '10x10ft': `${path}/Web/Rectangle/01/Physical/Web_Rectangle_01_Physical_White_10x10ft.webm`,
                        '20x20ft': `${path}/Web/Rectangle/01/Physical/Web_Rectangle_01_Physical_White_20x20ft.webm`,
                    },
                },
                transparent: {
                    green: {
                        '05x05ft': `${path}/Web/Rectangle/01/Transparent/Web_Rectangle_01_Transparent_Green_05x05ft.webm`,
                        '10x10ft': `${path}/Web/Rectangle/01/Transparent/Web_Rectangle_01_Transparent_Green_10x10ft.webm`,
                        '20x20ft': `${path}/Web/Rectangle/01/Transparent/Web_Rectangle_01_Transparent_Green_20x20ft.webm`,
                    },
                    red: {
                        '05x05ft': `${path}/Web/Rectangle/01/Transparent/Web_Rectangle_01_Transparent_Red_05x05ft.webm`,
                        '10x10ft': `${path}/Web/Rectangle/01/Transparent/Web_Rectangle_01_Transparent_Red_10x10ft.webm`,
                        '20x20ft': `${path}/Web/Rectangle/01/Transparent/Web_Rectangle_01_Transparent_Red_20x20ft.webm`,
                    },
                    tan: {
                        '05x05ft': `${path}/Web/Rectangle/01/Transparent/Web_Rectangle_01_Transparent_Tan_05x05ft.webm`,
                        '10x10ft': `${path}/Web/Rectangle/01/Transparent/Web_Rectangle_01_Transparent_Tan_10x10ft.webm`,
                        '20x20ft': `${path}/Web/Rectangle/01/Transparent/Web_Rectangle_01_Transparent_Tan_20x20ft.webm`,
                    },
                    white: {
                        '05x05ft': `${path}/Web/Rectangle/01/Transparent/Web_Rectangle_01_Transparent_White_05x05ft.webm`,
                        '10x10ft': `${path}/Web/Rectangle/01/Transparent/Web_Rectangle_01_Transparent_White_10x10ft.webm`,
                        '20x20ft': `${path}/Web/Rectangle/01/Transparent/Web_Rectangle_01_Transparent_White_20x20ft.webm`,
                    },
                },
            },
        },
        token: {
            '01': {
                _markers: {
                    loop: { start: 1000, end: 1000 },
                    forcedEnd: 1000,
                },                
                physical: {
                    green: `${path}/Web/Token/01/Physical/Web_Token_01_Physical_Green.webm`,
                    red: `${path}/Web/Token/01/Physical/Web_Token_01_Physical_Red.webm`,
                    tan: `${path}/Web/Token/01/Physical/Web_Token_01_Physical_Tan.webm`,
                    white: `${path}/Web/Token/01/Physical/Web_Token_01_Physical_White.webm`,
                },
                transparent: {
                    green: `${path}/Web/Token/01/Transparent/Web_Token_01_Transparent_Green.webm`,
                    red: `${path}/Web/Token/01/Transparent/Web_Token_01_Transparent_Red.webm`,
                    tan: `${path}/Web/Token/01/Transparent/Web_Token_01_Transparent_Tan.webm`,
                    white: `${path}/Web/Token/01/Transparent/Web_Token_01_Transparent_White.webm`,
                },
            },
            '02': {
                _markers: {
                    loop: { start: 1000, end: 1000 },
                    forcedEnd: 1000,
                },
                physical: {
                    green: `${path}/Web/Token/02/Physical/Web_Token_02_Physical_Green.webm`,
                    red: `${path}/Web/Token/02/Physical/Web_Token_02_Physical_Red.webm`,
                    tan: `${path}/Web/Token/02/Physical/Web_Token_02_Physical_Tan.webm`,
                    white: `${path}/Web/Token/02/Physical/Web_Token_02_Physical_White.webm`,
                },
                transparent: {
                    green: `${path}/Web/Token/02/Transparent/Web_Token_02_Transparent_Green.webm`,
                    red: `${path}/Web/Token/02/Transparent/Web_Token_02_Transparent_Red.webm`,
                    tan: `${path}/Web/Token/02/Transparent/Web_Token_02_Transparent_Tan.webm`,
                    white: `${path}/Web/Token/02/Transparent/Web_Token_02_Transparent_White.webm`,
                },
            },
        },
    };
    //--------------------
    //WINGS
    //--------------------
    database.wings = {
        angel: {
            '01': `${path}/Wings/Wings_Angel_01.webm`,
        },
        bird: {
            '01': `${path}/Wings/Wings_Bird_01.webm`,
            '02': `${path}/Wings/Wings_Bird_02.webm`,
        },
        devil: {
            '01': `${path}/Wings/Wings_Devil_01.webm`,
        },
        one_wing: {
            angel: {
                '01': `${path}/Wings/One_Wing/Wings_OneWing_Angel_01.webm`,
            },
            bird: {
                '01': `${path}/Wings/One_Wing/Wings_OneWing_Bird_01.webm`,
                '02': `${path}/Wings/One_Wing/Wings_OneWing_Bird_02.webm`,
            },
            devil: {
                '01': `${path}/Wings/One_Wing/Wings_OneWing_Devil_01.webm`,
            },
        },
    };
    //--------------------
    //WOUNDS
    //--------------------
    database.wounds = {
        cut: {
            _markers: {
                loop: { start: 2000, end: 2500 }    
            },
            '01': `${path}/Wounds/Cut/Cut_01.webm`,
            '02': `${path}/Wounds/Cut/Cut_02.webm`,
        },
        token_mask: {
            shatter: {
                center: {
                    '01': {
                        blue: {
                            full: `${path}/Wounds/Token_Mask/Shatter/Center/Wounds_TokenMask_Shatter_Center_01_Blue.webm`,
                            no_base: `${path}/Wounds/Token_Mask/Shatter/Center/Wounds_TokenMask_Shatter_Center_01_Blue_NoBase.webm`,
                        },
                        red: {
                            full: `${path}/Wounds/Token_Mask/Shatter/Center/Wounds_TokenMask_Shatter_Center_01_Red.webm`,
                            no_base: `${path}/Wounds/Token_Mask/Shatter/Center/Wounds_TokenMask_Shatter_Center_01_Red_NoBase.webm`,
                        },
                        white: {
                            full: `${path}/Wounds/Token_Mask/Shatter/Center/Wounds_TokenMask_Shatter_Center_01_White.webm`,
                            no_base: `${path}/Wounds/Token_Mask/Shatter/Center/Wounds_TokenMask_Shatter_Center_01_White_NoBase.webm`,
                        },
                    },
                },
                side: {
                    '01': {
                        blue: {
                            full: `${path}/Wounds/Token_Mask/Shatter/Side/Wounds_TokenMask_Shatter_Side_01_Blue.webm`,
                            no_base: `${path}/Wounds/Token_Mask/Shatter/Side/Wounds_TokenMask_Shatter_Side_01_Blue_NoBase.webm`,
                        },
                        red: {
                            full: `${path}/Wounds/Token_Mask/Shatter/Side/Wounds_TokenMask_Shatter_Side_01_Red.webm`,
                            no_base: `${path}/Wounds/Token_Mask/Shatter/Side/Wounds_TokenMask_Shatter_Side_01_Red_NoBase.webm`,
                        },
                        white: {
                            full: `${path}/Wounds/Token_Mask/Shatter/Side/Wounds_TokenMask_Shatter_Side_01_White.webm`,
                            no_base: `${path}/Wounds/Token_Mask/Shatter/Side/Wounds_TokenMask_Shatter_Side_01_White_NoBase.webm`,
                        },
                    },
                },
            },
            tear: {
                '01': {
                    green: {
                        full: `${path}/Wounds/Token_Mask/Tear/Wounds_TokenMask_Tear_01_Green.webm`,
                        no_base: `${path}/Wounds/Token_Mask/Tear/Wounds_TokenMask_Tear_01_Green_NoBase.webm`,
                    },
                    purple: {
                        full: `${path}/Wounds/Token_Mask/Tear/Wounds_TokenMask_Tear_01_Purple.webm`,
                        no_base: `${path}/Wounds/Token_Mask/Tear/Wounds_TokenMask_Tear_01_Purple_NoBase.webm`,
                    },
                    red: {
                        full: `${path}/Wounds/Token_Mask/Tear/Wounds_TokenMask_Tear_01_Red.webm`,
                        no_base: `${path}/Wounds/Token_Mask/Tear/Wounds_TokenMask_Tear_01_Red_NoBase.webm`,
                    },
                },
            },
        },
    };

}