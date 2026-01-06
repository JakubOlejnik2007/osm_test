import type { LatLngTuple } from 'leaflet'
import React from 'react'
import { MapContainer, Marker, Popup, TileLayer, Polyline, Tooltip } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import './App.css'

import { Container, Row, Col } from 'react-bootstrap'

const position: LatLngTuple = [52.48099996461549, 21.123043419183315]

const routes = [
  {
    id: 1,
    color: 'red',
    points: [
      [52.4812, 21.1223],
      [52.4818, 21.1230],
      [52.4823, 21.1240],
      [52.4830, 21.1235],
    ],
  },
  {
    id: 2,
    color: 'blue',
    points: [
      [52.4808, 21.1218],
      [52.4802, 21.1227],
      [52.4798, 21.1236],
      [52.4804, 21.1245],
    ],
  },
  {
    id: 3,
    color: 'green',
    points: [
      [52.4820, 21.1215],
      [52.4826, 21.1224],
      [52.4832, 21.1232],
      [52.4838, 21.1240],
      [52.4820, 21.1215],
      [52.4826, 21.1224],
      [52.4832, 21.1232],
      [52.4838, 21.1240],
      [52.4820, 21.1215],
      [52.4826, 21.1224],
      [52.4832, 21.1232],
      [52.4838, 21.1240],
      [52.4820, 21.1215],
      [52.4826, 21.1224],
      [52.4832, 21.1232],
      [52.4838, 21.1247],
    ],
  },
] as const


import L from 'leaflet'

function numberIcon(n: number, color: string) {
  return L.divIcon({
    className: 'num-marker',
    html: `<div style="
      background:${color};
      color:white;
      border-radius:50%;
      width:26px;
      height:26px;
      display:flex;
      align-items:center;
      justify-content:center;
      font-size:13px;
      font-weight:600;
    ">${n}</div>`,
    iconSize: [26, 26],
    iconAnchor: [13, 13],
  })
}



export default function App() {
  return (
    <>
      <header>
        <h1>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Accusamus voluptas illum rerum saepe porro repellendus odit cum veniam minima, ad hic voluptatibus eius doloremque! Nulla repellendus iure fuga commodi odio.</h1>
      </header>
      <Container fluid>

      </Container>
      <MapContainer center={position} zoom={13} scrollWheelZoom={true}
        keyboard={true}
        zoomControl={true}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={position}>
          <Popup>
            A pretty CSS3 popup. <br />
          </Popup>
        </Marker>
        {routes.map(route => (
          <React.Fragment key={route.id}>
            <Polyline positions={route.points} pathOptions={{ color: route.color }} />

            {route.points.map((pos, i) => (
              <Marker
                key={i}
                position={pos}
                icon={numberIcon(i + 1, route.color)}
              >
                <Tooltip>{`Trasa ${route.id} – punkt ${i + 1}`}</Tooltip>
              </Marker>
            ))}
          </React.Fragment>
        ))}

      </MapContainer>
    </>
  )
}