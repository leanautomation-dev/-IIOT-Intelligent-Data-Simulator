import os from 'os';
import {
  OPCUAServer,
  Variant,
  DataType,
  nodesets,
  VariantArrayType,
  MessageSecurityMode,
  SecurityPolicy
} from 'node-opcua';

// import { Model } from "simulation";
// import { plot } from "simulation-viz-console";


// let m = new Model({
//   timeStart: 2025,
//   timeLength: 100,
//   timeUnits: "Years"
// });

// let pipeline = m.Stock({
//   name: "pipeline",
//   initial: "{length: 320, dia: 38, name: 'segment A'}"
//   // units: "na"
// });


// let FlowRate = m.Variable({
//   name: "Flow Rate",
//   value: "{segmenta: 0.004, segmentb: 0.011, segmnetc: 0.011}",
//   units: "1 / Years"
// });

// let PresssureGrowth = m.Flow(null, pipeline, {
//   rate: "[pipeline] * [Flow Rate]",
//   units: "PSI / minute"
// });

// m.Link(FlowRate, PresssureGrowth);


// plot(m.simulate(), FlowRate);

  const Inlet_Temperature = 7.5;
  const Inlet_Pressure = 9.0;
  const Outlet_Pressure = 8.0;
  const Inlet_Flow = 5.0;
  const Outlet_Temperature = 10.0;
  const Outlet_Flow = 7.0;
  const Pipeline_Length = 1000;
  const Pipeline_Diameter = 0.4;
/**
 * @param {IAddressSpace} addressSpace
 */
function constructAddressSpace (addressSpace) {
  const namespace = addressSpace.getOwnNamespace();

  // we create a new folder under RootFolder
  const myDevice = namespace.addFolder('ObjectsFolder', {
    browseName: 'Pipeline Segment A'
  });
  const myDevice1 = namespace.addFolder('ObjectsFolder', {
    browseName: 'Pipeline Segment B'
  });


  namespace.addVariable({
    componentOf: myDevice1,
    nodeId: 's=SegmentB_Inlet_Temperature',
    browseName: 'Inlet_Temperature',
    dataType: 'Double',
    minimumSamplingInterval: 500,
    accessLevel: 'CurrentRead | CurrentWrite',
    userAccessLevel: 'CurrentRead | CurrentWrite',    
    value: {
      get: () => {
        const t = new Date() / 10000.0;
        const value = Inlet_Temperature + 10.0 * Math.cos(t);
        return new Variant({ dataType: DataType.Double, value });
      }
    }
  });

  namespace.addVariable({
    componentOf: myDevice1,
    nodeId: 's=SegmentB_Inlet_Pressure',
    browseName: 'Inlet_Pressure',
    dataType: 'Double',
    minimumSamplingInterval: 500,
    accessLevel: 'CurrentRead | CurrentWrite',
    userAccessLevel: 'CurrentRead | CurrentWrite',    
    value: {
      get: () => {
        const t = new Date() / 10000.0;
        const value = Inlet_Pressure + 10.0 * Math.cos(t);
        return new Variant({ dataType: DataType.Double, value });
      }
    }
  });



  namespace.addVariable({
    componentOf: myDevice1,
    nodeId: 's=SegmentB_Inlet_Flow',
    browseName: 'Inlet_Flow',
    dataType: 'Double',
    minimumSamplingInterval: 500,
    accessLevel: 'CurrentRead | CurrentWrite',
    userAccessLevel: 'CurrentRead | CurrentWrite',   
    value: {
      get: () => {
        const t = new Date() / 10000.0;
        const value = Inlet_Flow + 10.0 * Math.cos(t);
        return new Variant({ dataType: DataType.Double, value });
      }
    }
  });


  namespace.addVariable({
    componentOf: myDevice1,
    nodeId: 's=SegmentB_Outlet_Temperature',
    browseName: 'Outlet_Temperature',
    dataType: 'Double',
    minimumSamplingInterval: 500,
    accessLevel: 'CurrentRead | CurrentWrite',
    userAccessLevel: 'CurrentRead | CurrentWrite',    
    value: {
      get: () => {
        const t = new Date() / 10000.0;
        const value = Outlet_Temperature + 10.0 * Math.cos(t);
        return new Variant({ dataType: DataType.Double, value });
      }
    }
  });

  namespace.addVariable({
    componentOf: myDevice1,
    nodeId: 's=SegmentB_Outlet_Pressure',
    browseName: 'Outlet_Pressure',
    dataType: 'Double',
    minimumSamplingInterval: 500,
    accessLevel: 'CurrentRead | CurrentWrite',
    userAccessLevel: 'CurrentRead | CurrentWrite',    
    
    value: {
      get: () => {
        const t = new Date() / 10000.0;
        const value = Outlet_Pressure + 10.0 * Math.cos(t);
        return new Variant({ dataType: DataType.Double, value });
      }
    }
  });



  namespace.addVariable({
    componentOf: myDevice1,
    nodeId: 's=SegmentB_Outlet_Flow',
    browseName: 'Outlet_Flow',
    dataType: 'Double',
    minimumSamplingInterval: 500,
    accessLevel: 'CurrentRead | CurrentWrite',
    userAccessLevel: 'CurrentRead | CurrentWrite',    
    value: {
      get: () => {
        const t = new Date() / 10000.0;
        const value = Outlet_Flow + 10.0 * Math.cos(t);
        return new Variant({ dataType: DataType.Double, value });
      }
    }
  });

  // now let's add first variable in folder
  // the addVariableInFolder

  namespace.addVariable({
    componentOf: myDevice,
    nodeId: 's=Inlet_Temperature',
    browseName: 'Inlet_Temperature',
    dataType: 'Double',
    minimumSamplingInterval: 500,
    accessLevel: 'CurrentRead | CurrentWrite',
    userAccessLevel: 'CurrentRead | CurrentWrite',   
    value: {
      get: () => {
        const t = new Date() / 10000.0;
        const value = Inlet_Temperature + 10.0 * Math.sin(t);
        return new Variant({ dataType: DataType.Double, value });
      }
    }
  });

  namespace.addVariable({
    componentOf: myDevice,
    nodeId: 's=Inlet_Pressure',
    browseName: 'Inlet_Pressure',
    dataType: 'Double',
    minimumSamplingInterval: 500,
    accessLevel: 'CurrentRead | CurrentWrite',
    userAccessLevel: 'CurrentRead | CurrentWrite',    
    value: {
      get: () => {
        const t = new Date() / 10000.0;
        const value = Inlet_Pressure + 10.0 * Math.sin(t);
        return new Variant({ dataType: DataType.Double, value });
      }
    }
  });



  namespace.addVariable({
    componentOf: myDevice,
    nodeId: 's=Inlet_Flow',
    browseName: 'Inlet_Flow',
    dataType: 'Double',
    minimumSamplingInterval: 500,
    accessLevel: 'CurrentRead | CurrentWrite',
    userAccessLevel: 'CurrentRead | CurrentWrite',    
    value: {
      get: () => {
        const t = new Date() / 10000.0;
        const value = Inlet_Flow + 10.0 * Math.sin(t);
        return new Variant({ dataType: DataType.Double, value });
      }
    }
  });


  namespace.addVariable({
    componentOf: myDevice,
    nodeId: 's=Outlet_Temperature',
    browseName: 'Outlet_Temperature',
    dataType: 'Double',
    minimumSamplingInterval: 500,
    accessLevel: 'CurrentRead | CurrentWrite',
    userAccessLevel: 'CurrentRead | CurrentWrite',
    value: {
      get: () => {
        const t = new Date() / 10000.0;
        const value = Outlet_Temperature + 10.0 * Math.sin(t);
        return new Variant({ dataType: DataType.Double, value });
      }
    }
  });
  
  namespace.addVariable({
    componentOf: myDevice,
    nodeId: 's=Outlet_Pressure',
    browseName: 'Outlet_Pressure',
    dataType: 'Double',
    minimumSamplingInterval: 500,
    accessLevel: 'CurrentRead | CurrentWrite',
    userAccessLevel: 'CurrentRead | CurrentWrite',
    value: {
      get: () => {
        const t = new Date() / 10000.0;
        const value = Outlet_Pressure + 10.0 * Math.sin(t);
        return new Variant({ dataType: DataType.Double, value });
      }
    }
  });



  namespace.addVariable({
    componentOf: myDevice,
    nodeId: 's=Outlet_Flow',
    browseName: 'Outlet_Flow',
    dataType: 'Double',
    minimumSamplingInterval: 500,
    accessLevel: 'CurrentRead | CurrentWrite',
    userAccessLevel: 'CurrentRead | CurrentWrite',    
    value: {
      get: () => {
        const t = new Date() / 10000.0;
        const value = Outlet_Flow + 10.0 * Math.sin(t);
        return new Variant({ dataType: DataType.Double, value });
      }
    }
  });

  const uaVariable2 = namespace.addVariable({
    componentOf: myDevice,
    browseName: 'LDS_Version',
    dataType: 'String'
  });
  uaVariable2.setValueFromSource({
    dataType: DataType.String,
    value: 'LDS UA Server'
  });

  const uaVariable3 = namespace.addVariable({
    componentOf: myDevice,
    browseName: 'Length',
    dataType: 'Double',
    arrayDimensions: [3],
    accessLevel: 'CurrentRead | CurrentWrite',
    userAccessLevel: 'CurrentRead | CurrentWrite',
    valueRank: 1

  });
  uaVariable3.setValueFromSource({
    dataType: DataType.Double,
    // arrayType: VariantArrayType.Array,
    value: Pipeline_Length
  });
  const uaVariable4 = namespace.addVariable({
    componentOf: myDevice,
    browseName: 'Diameter',
    dataType: 'Double',
    arrayDimensions: [3],
    accessLevel: 'CurrentRead | CurrentWrite',
    userAccessLevel: 'CurrentRead | CurrentWrite',
    valueRank: 1

  });
  uaVariable4.setValueFromSource({
    dataType: DataType.Double,
    // arrayType: VariantArrayType.Array,
    value: Pipeline_Diameter
  });
  

  namespace.addVariable({
    componentOf: myDevice,
    nodeId: 'b=1020ffab',
    browseName: 'Percentage Memory Used',
    dataType: 'Double',
    minimumSamplingInterval: 1000,
    value: {
      get: () => {
        // const value = process.memoryUsage().heapUsed / 1000000;
        const percentageMemUsed = 1.0 - (os.freemem() / os.totalmem());
        const value = percentageMemUsed * 100;
        return new Variant({ dataType: DataType.Double, value });
      }
    }
  });
}

(async () => {
  try {
    // Let create an instance of OPCUAServer
    const server = new OPCUAServer({
      port: 26543, // the port of the listening socket of the server

      nodeset_filename: [
        nodesets.standard,
        nodesets.di
      ],
      buildInfo: {
        productName: 'Lean Automation LDS Server',

        buildNumber: '7658',
        buildDate: new Date(2025, 5, 26)
      },
      securityPolicies: [SecurityPolicy.None, SecurityPolicy.Basic256Sha256 ],
    });

  
    await server.initialize();
   

    constructAddressSpace(server.engine.addressSpace);

    // we can now start the server
    await server.start();

    console.log('LDS UA Server is now listening ... ( press CTRL+C to stop) ');

    
    server.endpoints[0].endpointDescriptions().forEach((endpoint) => {
      console.log(endpoint.endpointUrl, MessageSecurityMode[endpoint.securityMode], endpoint.securityPolicyUri.toString().padEnd(60));
      console.log("    ", endpoint.userIdentityTokens.map((x) => x.policyId.toString()).join(' '));
    });

    await new Promise((resolve) => process.once('SIGINT', resolve));

    await server.shutdown();
    console.log('LDS UA Server shutdown completed !');
  } catch (err) {
    console.log(err.message);
    process.exit(-1);
  }
})();
