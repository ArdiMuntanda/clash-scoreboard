import React, { useEffect, useState } from 'react'
import {Modal, NativeEventEmitter, NativeModules, PermissionsAndroid, Platform, StatusBar, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native'
import { Octicons } from '@expo/vector-icons';
import { color } from '../utils/colors';
import { Fontisto } from '@expo/vector-icons';

import BleManager, {
    BleDisconnectPeripheralEvent,
    BleManagerDidUpdateValueForCharacteristicEvent,
    BleScanCallbackType,
    BleScanMatchMode,
    BleScanMode,
    Peripheral,
  } from 'react-native-ble-manager';

const BleManagerModule = NativeModules.BleManager;
const bleManagerEmitter = new NativeEventEmitter(BleManagerModule);
const SECONDS_TO_SCAN_FOR = 7;
const SERVICE_UUIDS= [];
const ALLOW_DUPLICATES = true;

const Header = () => {
    const [isModalOpen, setModal] = useState(false); 
    const [isEnabled, setIsEnabled] = useState(false);
    const [isEnabled2, setIsEnabled2] = useState(false);
    const [isScanning, setIsScanning] = useState(false);
    const [peripherals, setPeripherals] = useState(new Map());

    useEffect(() => {
        const listeners = [
            bleManagerEmitter.addListener(
              'BleManagerDiscoverPeripheral',
              handleDiscoverPeripheral,
            ),
            bleManagerEmitter.addListener('BleManagerStopScan', handleStopScan),
            bleManagerEmitter.addListener(
              'BleManagerDisconnectPeripheral',
              handleDisconnectedPeripheral,
            ),
            bleManagerEmitter.addListener(
              'BleManagerDidUpdateValueForCharacteristic',
              handleUpdateValueForCharacteristic,
            ),
        ];

        return () => {
            for (const listener of listeners) {
              listener.remove();
            }
        };
    }, []);

    const addOrUpdatePeripheral = (id, updatedPeripheral) => {
        setPeripherals(map => new Map(map.set(id, updatedPeripheral)));
      };

    function handleSwitch() {

        setIsEnabled(!isEnabled);
        console.log(BleManager);
        if(isEnabled === !true) {
            BleManager.start({showAlert: false})
            .then(() => console.log('BleManager started.'))
            .catch(error =>console.log(error));

            handleAndroidPermissions(); 
            startScan();
        } else {
            handleStopScan();
        }


    }

    function handleAndroidPermissions() {
        if (Platform.OS === 'android' && Platform.Version >= 31) {
            PermissionsAndroid.requestMultiple([
              PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
              PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
            ]).then(result => {
                if (result) {
                    // Permission granted
                    console.log('User granted runtime permissions android ');
                } else {
                    console.log('User refuses runtime permissions android ');
                }
            });
        } else if (Platform.OS === 'android' && Platform.Version >= 23) {
            PermissionsAndroid.check(
              PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
            ).then(checkResult => {
              if (checkResult) {
                console.log('permissions granted')
              } else {
                PermissionsAndroid.request(
                  PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
                ).then(requestResult => {
                  if (requestResult) {
                    console.log("runtime android <12 permissions granted")
                  } else {
                    console.log(
                      'User refuses runtime permission android <12',
                    );
                  }
                });
              }
            });
          }
    }

    const connectPeripheral = async (peripheral) => {
        try {
            if (peripheral) {
              addOrUpdatePeripheral(peripheral.id, {...peripheral, connecting: true});
      
              await BleManager.connect(peripheral.id);

              console.log(`user connected.`);
      
              addOrUpdatePeripheral(peripheral.id, {
                ...peripheral,
                connecting: false,
                connected: true,
              });
      
              // before retrieving services, it is often a good idea to let bonding & connection finish properly
              await sleep(900);
      
              /* Test read current RSSI value, retrieve services first */
              const peripheralData = await BleManager.retrieveServices(peripheral.id)
              console.log(
                `retrieved peripheral services`,
                peripheralData
              );
      
              const rssi = await BleManager.readRSSI(peripheral.id);
              console.debug(
                ` retrieved current RSSI value: ${rssi}`
              );
      
              if (peripheralData.characteristics) {
                for (let characteristic of peripheralData.characteristics) {
                  if (characteristic.descriptors) {
                    for (let descriptor of characteristic.descriptors) {
                      try {
                        let data = await BleManager.readDescriptor(
                          peripheral.id,
                          characteristic.service,
                          characteristic.characteristic,
                          descriptor.uuid,
                        );
                        console.debug(
                          `[connectPeripheral][${peripheral.id}] descriptor read as:`,
                          data,
                        );
                      } catch (error) {
                        console.error(
                          `[connectPeripheral][${peripheral.id}] failed to retrieve descriptor ${descriptor} for characteristic ${characteristic}:`,
                          error,
                        );
                      }
                    }
                  }
                }
              }
      
              let p = peripherals.get(peripheral.id);
              if (p) {
                addOrUpdatePeripheral(peripheral.id, {...peripheral, rssi});
              }
            }
        } catch (error) {
            console.error(
                `[connectPeripheral][${peripheral.id}] connectPeripheral error`,
                error,
            );
        }
    };

    function sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    const retrieveConnected = async () => {
        try {
            const connectedPeripherals = await BleManager.getConnectedPeripherals();
            if (connectedPeripherals.length === 0) {
                 console.warn('[retrieveConnected] No connected peripherals found.');
                return;
            }
    
            console.debug('[retrieveConnected] connectedPeripherals',
            connectedPeripherals,
            );
    
            for (var i = 0; i < connectedPeripherals.length; i++) {
                var peripheral = connectedPeripherals[i];
                addOrUpdatePeripheral(peripheral.id, {...peripheral, connected: true});
            }
        } catch (error) {
            console.error(
                '[retrieveConnected] unable to retrieve connected peripherals.',
                error,
            );
        }
    };

    const startScan = () => {
        if (!isScanning) {
            // reset found peripherals before scan
            setPeripherals(new Map());

            try {
                console.debug('[startScan] starting scan...');
                setIsScanning(true);
                BleManager.scan(SERVICE_UUIDS, SECONDS_TO_SCAN_FOR, ALLOW_DUPLICATES, {
                matchMode: BleScanMatchMode.Sticky,
                scanMode: BleScanMode.LowLatency,
                callbackType: BleScanCallbackType.AllMatches,
            })
                .then(() => {
                    console.debug('[startScan] scan promise returned successfully.');
                })
                .catch(err => {
                    console.error('[startScan] ble scan returned in error', err);
                });
            } catch (error) {
                console.error('[startScan] ble scan error thrown', error);
            }
        }
    };
    
    const handleStopScan = () => {
        console.debug('[handleStopScan] scan is stopped.');
        setIsScanning(false);
    };

    const handleDiscoverPeripheral = (peripheral) => {
        if (!peripheral.name) {
          peripheral.name = 'NO NAME';
        }
        addOrUpdatePeripheral(peripheral.id, peripheral);
        connectPeripheral(peripheral);

    };

    const handleDisconnectedPeripheral = (event) => {
        let peripheral = peripherals.get(event.peripheral);
        if (peripheral) {
            console.debug(`[handleDisconnectedPeripheral][${peripheral.id}] previously connected peripheral is disconnected.`,
            event.peripheral);
          addOrUpdatePeripheral(peripheral.id, {...peripheral, connected: false});
        }
        console.debug(
          `[handleDisconnectedPeripheral][${event.peripheral}] disconnected.`,
        );
    };

    const handleUpdateValueForCharacteristic = (data) => {
        console.debug(
          `[handleUpdateValueForCharacteristic] received data from '${data.peripheral}' with characteristic='${data.characteristic}' and value='${data.value}'`,
        );
    };

    const handleInternetSwitch = () => {
        setIsEnabled2((previous) => !previous);
        //Internet broadcast logic
    }

  return (
    <View style={styles.container}>
        <Text style={styles.logoText}>CLASH BOARD</Text>
        <TouchableOpacity onPress={() => setModal(true)}>
            <Octicons name="broadcast" size={25} color="black" />
        </TouchableOpacity>
        <Modal animationType="slide" 
        transparent={true} visible={isModalOpen}>
            <View style={styles.modalSection}>
                <View style={[styles.modalBloc, Platform.OS === "ios" ? styles.shadowIOS : styles.shadowAndroid]} >
                    <TouchableOpacity onPress={() =>setModal(false)} style={[styles.modalCloser]} >
                        <Fontisto name="close-a" size={22} color="black" />
                    </TouchableOpacity>
                    <View>
                        <Text style={styles.title}>Broadcast </Text>
                        <View style={styles.broadcast}>
                            <Text style={styles.type}>Internet </Text>
                            <Switch
                                trackColor={{false: '#767577', true: color.primary}}
                                thumbColor={isEnabled ? '#f4f3f4' : '#f4f3f4'}
                                ios_backgroundColor="#3e3e3e"
                                onChange={handleInternetSwitch}
                                value={isEnabled2}
                            />

                        </View>
                        <View style={styles.broadcast}>
                            <Text style={styles.type}>Bluetooth</Text>
                            <Switch
                                trackColor={{false: '#767577', true: color.primary}}
                                thumbColor={isEnabled ? '#f4f3f4' : '#f4f3f4'}
                                ios_backgroundColor="#3e3e3e"
                                onChange={handleSwitch}
                                value={isEnabled}
                            />
                        </View>
                    </View>

                </View>
            </View>
        </Modal>
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center', 
        justifyContent: 'space-between',
        height: 60, 
        width: "100%", 
        marginTop: StatusBar.currentHeight || 0, 
        paddingHorizontal: 20,
    }, 
    logo: {
        height: 45, 
    }, 
    logoText: {
        fontSize: 20, 
        fontWeight: 'bold', 
        color: color.primary,
    }, 
    modalCloser: {
        position: 'absolute',
        top: 20, 
        right: 20
    }, 
    modalSection: {
        flex:1, 
        backgroundColor: "transparent"
    }, 
    modalBloc: {
        paddingVertical: 50, 
        paddingHorizontal: 20,
        height: "75%",
        width: "100%",
        backgroundColor: "white",
        position: 'absolute',
        bottom: -5, 
        borderRadius: 5
    }, 
    title: {
        fontSize: 20, 
        fontWeight: "bold"
    },
    shadowAndroid: {
        elevation: 20,
        shadowColor: '#52006A',
    }, 
    shadowIOS: {
        shadowColor: '#171717',
        shadowOffset: {width: -2, height: 4},
        shadowOpacity: 0.2,
        shadowRadius: 3,
    }, 
    broadcast: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: "space-between",
        width: "90%",
        paddingLeft: 15
    },
    type: {
        fontSize: 18, 
    }

})

export default Header