import * as React from 'react';
import { Text, View, TextStyle, ViewStyle, findNodeHandle, Button } from 'react-native';
import { MaterialIcons, Entypo } from '@expo/vector-icons';
import { ActionSheetOptions } from '@expo/react-native-action-sheet';

const icon = (name: string) => <MaterialIcons key={name} color='#666' name={name} size={24} />;

interface Props {
  title?: string;
  btnIcon?: string;
  showActionSheetWithOptions: (
    options: ActionSheetOptions,
    callback: (buttonIndex: number) => void
  ) => void;
  onSelection: (index: number) => void;
  withTitle?: boolean;
  withMessage?: string;
  withIcons?: boolean;
  optionList: any;
  iconList?: any;
  withSeparators?: boolean;
  withCustomStyles?: boolean;
  withAnchor?: boolean;
  useModal?: boolean;
  cancelButtonIndex?: number
}

// A custom button that shows examples of different share sheet configurations
export default class ShowActionSheetButton extends React.PureComponent<Props> {
  static defaultProps = {
    withTitle: false,
    withMessage: false,
    withIcons: false,
    withSeparators: false,
    withCustomStyles: false,
    withAnchor: false,
    cancelButtonIndex: null,
    onSelection: null,
    useModal: false,
  };

  _anchorRef = React.createRef<Button>();

  _showActionSheet = () => {
    const {
      withAnchor,
      withTitle,
      withMessage,
      withIcons,
      withSeparators,
      withCustomStyles,
      cancelButtonIndex,
      onSelection,
      showActionSheetWithOptions,
      useModal,
    } = this.props;

    // Same interface as https://facebook.github.io/react-native/docs/actionsheetios.html
    const options = this.props.optionList ? this.props.optionList: '';
    const icons = withIcons
      ? this.props.iconList.map(i => icon(i))
      : undefined;
    const title = withTitle ? this.props.title : undefined;
    const message = withMessage
      ? withMessage
      : undefined;
    const destructiveButtonIndex = 0;
    //const cancelButtonIndex = 3;
    const textStyle: TextStyle | undefined = withCustomStyles
      ? {
          fontSize: 20,
          fontWeight: '500',
          color: 'blue',
        }
      : undefined;
    const titleTextStyle: TextStyle | undefined = withCustomStyles
      ? {
          fontSize: 24,
          textAlign: 'center',
          fontWeight: '700',
          color: 'orange',
        }
      : undefined;
    const messageTextStyle: TextStyle | undefined = withCustomStyles
      ? {
          fontSize: 12,
          color: 'purple',
          textAlign: 'right',
        }
      : undefined;
    const containerStyle: ViewStyle | undefined = withCustomStyles
      ? {
          backgroundColor: 'lightgrey',
        }
      : undefined;
    const anchor: number | null = this._anchorRef.current
      ? findNodeHandle(this._anchorRef.current)
      : null;

    showActionSheetWithOptions(
      {
        options,
        cancelButtonIndex,
        destructiveButtonIndex,
        title,
        message,
        icons,
        //iPad only
        anchor: withAnchor && anchor ? anchor : undefined,
        // Android only
        tintIcons: true,
        // Android only; default is true
        showSeparators: withSeparators,
        // Affects Android only; default is false
        textStyle,
        // Android only
        titleTextStyle,
        // Android only
        messageTextStyle,
        // Android only,
        containerStyle,
        // Android only,
        useModal,
      },
      (buttonIndex: number) => {
        // Do something here depending on the button index selected
        onSelection(buttonIndex);
      }
    );
  };

  render() {
    const { title } = this.props;
    const { btnIcon } = this.props;
    return (
      <View style={{alignContent:'center', alignItems:'center', alignSelf:'center', justifyContent:'center'}}>
        <Entypo.Button
          style={{alignContent:'center', paddingLeft:15, fontSize:16, alignItems:'center', alignSelf:'center', justifyContent:'center'}}
          name={btnIcon}
          backgroundColor="#EE5253"
          onPress={this._showActionSheet}
          ref={this._anchorRef}>
          {title && <Text  style={{ fontSize: 15, color: '#fff'}}> {title}</Text>}
      
        </Entypo.Button>
      </View>
    );
  }
}