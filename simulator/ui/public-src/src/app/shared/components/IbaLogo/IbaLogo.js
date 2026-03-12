import React, { Component } from "react";
import Icon from "material-ui/Icon";

import logoUrl from 'images/logo.svg';

class IbaLogo extends Component {
    render() {
        return (
            <img src={logoUrl} {...this.props} />
        );
    }
}

export default IbaLogo;
