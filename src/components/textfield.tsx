import React, {useState} from 'react'
import { View, Text } from 'react-native'
import { Input} from '@ui-kitten/components';
import validate from 'validate.js';

export const TextField = (props): React.ReactElement => {

    const validation_rules = {
        gsm: {
            presence: {message: 'numarası zorunludur.'},
            format: {
              pattern: /^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/,
              message: function(value, attribute, validatorOptions, attributes, globalOptions) {
                return validate.format("^%{num} geçerli bir gsm numarası değil.", {
                  num: value
                });
              }
            }
          },
        email: {
            presence: {
                message: '^E-posta adresi gerekli.'
            }, 
            email:  { 
                message: '^E-posta adresi geçersiz.'
            }
        },
        required: {
          presence: {
              message: '^Boş bırakılmamalıdır.'
          }
        },
        password: {
          presence: {
              message: '^Boş bırakılmamalıdır.'
          },
          length: {
            minimum: 6,
            tooShort: '^needs to have %{count} words or more'
          }
        }
    }
    const [err_msg, setErrMsg] = useState('');

    const run_validate = (value) => {
        value = value == '' ? null : value
        if(props.validate == "email") {
            const r = validate({email: value}, validation_rules) || []
            setErrMsg(r.email)
        }
        if(props.validate == "gsm") {
            const r = validate({gsm: value}, validation_rules) || []
            setErrMsg(r.gsm)
        }
        if(props.validate == "required") {
          const r = validate({required: value}, validation_rules) || []
          setErrMsg(r.required)
        }
        if(props.validate == "password") {
          const r = validate({password: value}, validation_rules) || []
          setErrMsg(r.password)
        }
    };

    return (
        <View>
        <Input
        multiline={props.multiline}
        editable={props.editable}
        placeholder={props.placeholder}
        autoCapitalize={props.autoCapitalize}
        style={props.formInput}
        textStyle={props.textStyle}
        keyboardType={props.keyboardType}
        autoCorrect={false}
        autoCapitalize={props.autoCapitalize || 'none'}
        secureTextEntry={props.secureTextEntry}
        label={props.label}
        onChangeText={props.onChangeText}
        onBlur={() => run_validate(props.val)}
        value={props.value}
        maxLength={props.maxlen}
        disabled={props.disabled}
        />
        {!!err_msg && <Text style={{color:'red'}}>{err_msg}</Text>}
      </View>
    )
}