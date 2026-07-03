<?php

class PartnerService
{
    private $crm;

    public function __construct()
    {
        require_once __DIR__ . '/EspoCRMService.php';
        $this->crm = new EspoCRMService();
    }

    public function getAll()
    {
        return $this->crm->get('CChannelPartner');
    }

    public function getById($id)
    {
        return $this->crm->get('CChannelPartner/' . urlencode($id));
    }

    public function create($data)
    {
        return $this->crm->post('CChannelPartner', $data);
    }

    public function update($id, $data)
    {
        return $this->crm->put('CChannelPartner/' . urlencode($id), $data);
    }

    public function delete($id)
    {
        return $this->crm->delete('CChannelPartner/' . urlencode($id));
    }
}
