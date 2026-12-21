import React from 'react';
import '../styles/lineatemporal.scss'
export default function Lineatemporal() {
  return (
    <>
        <table className='lineatemporal'>
            <tr>
                <th className='triasico'>TRIASICO</th>
                <th className='jurasico'>JURASICO</th>
                <th className='cretasico'>CRETASICO</th>
            </tr>
            <tr>
                <td>
                    <table>
                        <tr>
                            <th className='triasicoinferior'>inf</th>
                            <th className='triasicomedio'>med</th>
                            <th className='triasicosuperior'>sup</th>
                        </tr>
                        <tr>
                            <td>
                                <table>
                                    <tr>
                                        <td className='triasico-subinferior-ind'>Ind</td>
                                        <td className='triasico-subinferior-ole'>Ole</td>
                                    </tr>
                                </table>
                            </td>
                            <td >
                                <table>
                                    <tr>
                                        <td className='triasico-submedio-ani'>Ani</td>
                                        <td className='triasico-submedio-lad'>Lad</td>
                                    </tr>
                                </table>
                            </td>
                            <td >
                                <table>
                                    <tr>
                                        <td className='triasico-subsuperior-car'>Car</td>
                                        <td className='triasico-subsuperior-nor'>Nor</td>
                                        <td className='triasico-subsuperior-rha'>Rha</td>
                                    </tr>
                                </table>
                            </td>
                        </tr>
                    </table>
                </td>
                <td>
                    <table>
                        <tr>
                            <th className='jurasicoinferior'>inf</th>
                            <th className='jurasicomedio'>med</th>
                            <th className='jurasicosuperior'>sup</th>
                        </tr>
                        <tr>
                            <td >
                                <table>
                                    <tr>
                                        <td className='jurasico-subinferior-het'>Het</td>
                                        <td className='jurasico-subinferior-sin'>Sin</td>
                                        <td className='jurasico-subinferior-pli'>Pli</td>
                                        <td className='jurasico-subinferior-toa'>Toa</td>
                                    </tr>
                                </table>
                            </td>
                            <td >
                                <table>
                                    <tr>
                                        <td className='jurasico-submedio-aal'>Aal</td>
                                        <td className='jurasico-submedio-baj'>Baj</td>
                                        <td className='jurasico-submedio-bat'>Bat</td>
                                        <td className='jurasico-submedio-cal'>Cal</td>
                                    </tr>
                                </table>
                            </td>
                            <td >
                                <table>
                                    <tr>
                                        <td className='jurasico-subsuperior-oxf'>Oxf</td>
                                        <td className='jurasico-subsuperior-kim'>Kim</td>
                                        <td className='jurasico-subsuperior-tit'>Tit</td>
                                    </tr>
                                </table>
                            </td>
                        </tr>
                    </table>
                </td>
                <td>
                    <table>
                        <tr>
                            <th className='cretasicoinferior'>inf</th>
                            <th className='cretasicosuperior'>sup</th>
                        </tr>
                        <tr>
                            <td >
                                <table>
                                    <tr>
                                        <td className='cretasico-subinferior-ber'>Ber</td>
                                        <td className='cretasico-subinferior-val'>Val</td>
                                        <td className='cretasico-subinferior-hau'>Hau</td>
                                        <td className='cretasico-subinferior-bar'>Bar</td>
                                        <td className='cretasico-subinferior-apt'>Apt</td>
                                        <td className='cretasico-subinferior-alb'>Alb</td>
                                    </tr>
                                </table>
                            </td>
                            <td >
                                <table>
                                    <tr>
                                        <td className='cretasico-subsuperior-cen'>Cen</td>
                                        <td className='cretasico-subsuperior-tur'>Tur</td>
                                        <td className='cretasico-subsuperior-con'>Con</td>
                                        <td className='cretasico-subsuperior-san'>San</td>
                                        <td className='cretasico-subsuperior-cam'>Cam</td>
                                        <td className='cretasico-subsuperior-maa'>Maa</td>
                                    </tr>
                                </table>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
            
        </table>
    </>
  );
}