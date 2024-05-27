import React, { useState } from 'react'
import { StyleSheet, TouchableOpacity, Text, Dimensions, Platform, Pressable } from 'react-native'
import { color } from '../utils/colors';

const Timer = (props) => {
    const [nbrPeriod, setnbrPeriod] = useState(props.period);
    const [min_per_period, setMin] = useState(props.minute);
    const [isRunning, setIsRunning] = useState(false);
    
    const [minutes, setMinutes] = useState(min_per_period-1);
    const [seconds, setSeconds] = useState(59);
    const [periods, setPeriods] = useState(1);
    const [timer, setTimer] = useState(null)

    function startClock () {
            let sec=seconds;
            let min=minutes; 
            let per= 1;
         setTimer(setInterval(() => {
            if (sec == 0) {
                if (min >= 0) {
                    min--;
                    sec= 59; 
                    if (min === 0) {
                        if(per < 4) {
                            per++; 
                        } else {
                            stopClock(); 
                            sec = 0; 
                            min = 0; 
                        }
                    }
                } else {
                    stopClock();
                    min = 0; 
                    sec = 0;
                }
            } else {
                sec--; 
            }
         setSeconds(sec);
         setMinutes(min); 
         setPeriods(per);    
        }, 1000)); 

    }

    function stopClock() {
        clearInterval(timer); 
    }

    function resetClock() {
        stopClock();
        setMinutes(min_per_period-1);
        setSeconds(5);
    }
    
  return <Pressable  style={[styles.timer, 
  Platform.OS === "ios" ? styles.shadowIOS : styles.shadowAndroid, {backgroundColor: `${props.bg}`}]} onPress={() => {setIsRunning(!isRunning);{!isRunning? startClock() : stopClock()}}} onLongPress={resetClock}>
            <Text style={styles.title}>{periods}</Text>
            <Text style={styles.title}>{`${minutes}`.length < 2 && "0"}{minutes}:{`${seconds}`.length < 2 && "0"}{seconds}</Text>
            
    </Pressable>
}

const styles = StyleSheet.create({
    pointButton: {
        backgroundColor: "white", 
        height: "18%", 
        gap: 5, 
        alignItems: 'center', 
        justifyContent: "center", 
        borderRadius: 5,
        width: ((Dimensions.get('window').width)/3) - 25, 
    },
    timer: {
        height: "10%", 
        gap: 5, 
        backgroundColor: "white", 
        alignItems: 'center', 
        justifyContent: "center", 
        borderRadius: 5,
        width: ((Dimensions.get('window').width)/3) - 25, 
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between', 
        paddingHorizontal: 10
    }, 
    title: {
        fontSize: 22,
        fontWeight: "bold" 
        
    }, 
    shadowAndroid: {
        elevation: 20,
        shadowColor: color.darkGray,
    }, 
    shadowIOS: {
        shadowColor: color.darkGray,
        shadowOffset: {width: -2, height: 4},
        shadowOpacity: 0.2,
        shadowRadius: 3,
    }
    
})
export default Timer