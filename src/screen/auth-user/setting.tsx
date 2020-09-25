import React from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import { Button, Layout,  Divider, Text, Toggle  } from '@ui-kitten/components';
import * as firebase from 'firebase';
import {KeyboardView} from '../../components/keyboard-view';
import LoaderContext from '../../components/loader-context';
import {TextField} from '../../components/textfield';
import {Validation} from '../../components/validation';
import {showToastr} from '../../services/toastr'
import UserAuth from '../../services/user-auth';
import { Setting } from '../../components/settings-section.component';

export default class Settings extends React.Component {
    static contextType = LoaderContext

    userAuth = new UserAuth();
    componentDidMount() {
      //this.context.setVisible({visible: false})
    }

    constructor(props) {
        super(props)
        this.state = {
          'password': '',
        };
    }
    render() {
        return (
          <Layout style={styles.container}>
          <Setting
            style={styles.setting}
            hint='Edit Profile'
          />
          <Setting
            style={styles.setting}
            hint='Change Password'
          />
          <Setting
            style={[styles.setting, styles.section]}
            hint='Notification'
          />
          <Setting
            style={styles.setting}
            hint='Privacy'
          />
          <Setting
            style={[styles.setting, styles.section]}
            hint='Sound Enabled'
            >    <Toggle/>
          </Setting>
        </Layout>
        );
      }
    };
    
    
    /* Styles */
 const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  setting: {
    padding: 16,
  },
  section: {
    paddingTop: 32,
  },
});