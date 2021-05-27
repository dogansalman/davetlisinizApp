import React from 'react';
import { StyleSheet, View, ViewProps, TouchableOpacity } from 'react-native';
import { Avatar, AvatarProps, ButtonElement, ButtonProps } from '@ui-kitten/components';

export interface ProfileAvatarProps extends AvatarProps {
  editButton?: () => ButtonElement;
  onPress?: () => any;
}

export const ProfileAvatar = (props: ProfileAvatarProps): React.ReactElement<ViewProps> => {

  const renderEditButtonElement = (): ButtonElement => {
    const buttonElement: React.ReactElement<ButtonProps> = props.editButton();
    if(!buttonElement) return null;
    
    return React.cloneElement(buttonElement, {
      style: [buttonElement.props.style, styles.editButton],
    });
  };

  const { style, editButton, onPress, ...restProps } = props;

  return (
    <TouchableOpacity onPress={onPress}>
    <View style={style}>
      <Avatar
        style={[style, styles.avatar]}
        {...restProps}
      />
      {editButton && renderEditButtonElement()}
    </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  avatar: {
    alignSelf: 'center',
    borderColor:'#fff',
    borderWidth:5
  },
  editButton: {
    position: 'absolute',
    alignSelf: 'flex-end',
    bottom: 0,
  },
});

