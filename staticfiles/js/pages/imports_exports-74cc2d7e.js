function updateDownloadLink() {
                    const frequency = document.getElementById('frequency').value;
                    const downloadButton = document.getElementById('download_button');
                    let timeParam = 'yearly';

                    if (frequency === 'Monthly') {
                        timeParam = 'monthly';
                    } else if (frequency === 'Quarterly') {
                        timeParam = 'qrt';
                    }

                    downloadButton.href = `https://api.econlabs.net/files/trade/jp/?types=country&agg=${timeParam}&agr=false&group=false`;
                }
