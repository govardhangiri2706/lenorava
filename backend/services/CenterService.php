<?php

class CenterService
{
    private $crm;

    public function __construct()
    {
        require_once __DIR__ . '/EspoCRMService.php';
        $this->crm = new EspoCRMService();
    }

    public function getAll()
    {
        return $this->crm->get('CCenter');
    }

    public function getById($id)
    {
        return $this->crm->get('CCenter/' . urlencode($id));
    }

    public function create($data)
    {
        return $this->crm->post('CCenter', $data);
    }

    public function update($id, $data)
    {
        return $this->crm->put('CCenter/' . urlencode($id), $data);
    }

    public function delete($id)
    {
        return $this->crm->delete('CCenter/' . urlencode($id));
    }
}
