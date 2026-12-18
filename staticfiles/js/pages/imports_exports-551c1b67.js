function updateDownloadLink2() {
                    const frequency2 = document.getElementById('frequency_2').value;
                    const downloadButton2 = document.getElementById('download_button_2');
                    let timeParam2 = 'yearly';

                    if (frequency2 === 'Monthly') {
                        timeParam2 = 'monthly';
                    } else if (frequency2 === 'Quarterly') {
                        timeParam2 = 'qrt';
                    }

                    downloadButton2.href = `https://api.econlabs.net/files/trade/jp/?types=country&agg=${timeParam2}&agr=false&group=false`;
                }
