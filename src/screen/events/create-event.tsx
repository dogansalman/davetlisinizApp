import React from 'react';
import { ScrollView, View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { Button, Layout, Divider, AutocompleteItem, Autocomplete } from '@ui-kitten/components';
import LoaderContext from '../../components/loader-context';
import {TextField} from '../../components/textfield';
import {Validation} from '../../components/validation';
import {showToastr} from '../../services/toastr';
import {KeyboardView} from '../../components/keyboard-view';
import {EventTypes} from '../../model/event-types';

const filter = (item, query) => item.name.toLowerCase().includes(query.toLowerCase());

const renderOption = (item, index) => (
    <AutocompleteItem
    key={index}
    title={item.name}
    />
);

export default class CreateEvent extends React.Component {

    static contextType = LoaderContext;

    constructor(props) {
       super(props)
      // this.context.setVisible({ visible: true });
       this.state = {
        'value': '',
        'data': EventTypes
       }
     
    }

    onChangeText = (query) => {
        this.setState({'value': query})
        this.setState({'data': EventTypes.filter(item => filter(item, query))})
    };    
    
    onSelect = (index) => {
        this.setState({'value': EventTypes[index].name});
    };

    componentDidMount() { 
        this.context.setVisible({ visible: false });
        
    }

    render() {
        return(
            <KeyboardView style={styles.container}>
            <ScrollView
              style={styles.container}
              contentContainerStyle={styles.contentContainer}>
              <Layout
                style={styles.photoSection}
                level='1'>
                <View style={styles.nameSection}>
                    <Button
                        style={styles.doneButton}
                        onPress={null}>
                        KONUM EKLE
                    </Button>
                </View>
              </Layout>
              <View style={[styles.container, styles.formContainer]}>
                <Autocomplete
                    placeholder='Organizasyon ?'
                    value={this.state.value}
                    onSelect={this.onSelect}
                    onChangeText={this.onChangeText}>
                    {this.state.data.map(renderOption)}
                </Autocomplete>
                
                <TextField
                  label={'E-Posta'}
                  validate={'email'}
                  placeholder='E-posta'
                  val={null}
                  keyboardType={'email-address'}
                  onChangeText={value => this.setState({'email': value})}/>
                <Divider></Divider>
              </View>
            </ScrollView>
            <View style={styles.padding}>
              <Button
                style={styles.doneButton}
                onPress={null}>
                TAMAM
              </Button>
              </View>
            </KeyboardView>
        )
    }
}

/* Styles */
const styles = StyleSheet.create({
    containerInputButton: {
      flexDirection: 'row',
    },
    container: {
      flex: 1,
      backgroundColor: '#ffffff',
    },
    contentContainer: {
      paddingBottom: 24,
    },
    photoSection: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 16,
    },
    photo: {
      aspectRatio: 1.0,
      height: 76,
    },
    formContainer: {
      marginTop: 48,
      paddingHorizontal: 16,
    },
    photoButton: {
      aspectRatio: 1.0,
      height: 32,
      borderRadius: 16,
    },
    nameSection: {
      flex: 1,
      marginHorizontal: 8,
    },
    doneButton: {
      marginTop: 24,
    },
    padding: {
      padding: 16,
    },
    tinyButtonContainer: {
      alignItems: 'center',
      marginTop:10,
      padding:5
    },
    tinyButton: {
      color:'#d5d5d5',
      fontSize: 14,
      marginVertical: 0
    }
  })
  

  
