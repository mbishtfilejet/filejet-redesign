$(function () {

    const dateRangeInputs = $('.integrationTabsContent .integration-daterange');

    dateRangeInputs.each(function () {
        let el = $(this);
        el.daterangepicker({
            ranges: {
                'Last 24 Hours': [moment().subtract(24, 'hours'), moment()],
                'Last 7 Days': [moment().subtract(6, 'days'), moment()],
                'Last Month': [moment().subtract(1, 'month').startOf('month'), moment().subtract(1, 'month').endOf('month')],
            },
            startDate: moment().subtract(24, 'hours'),
            endDate: moment(),
            drops: 'auto',
            autoUpdateInput: false,
        })
    });

    dateRangeInputs.on('apply.daterangepicker', function (ev, picker) {
        $(this).val(picker.chosenLabel === picker.locale.customRangeLabel
            ? picker.startDate.format('DD MMM YYYY') + ' - ' + picker.endDate.format('DD MMM YYYY')
            : picker.chosenLabel);
    });

    // show the default range ("Last 24 Hours") on load just for reference only
    dateRangeInputs.each(function () {
        const picker = $(this).data('daterangepicker');
        picker.calculateChosenLabel(); // sets chosenLabel from startDate/endDate
        $(this).trigger('apply.daterangepicker', [picker]);
    });


    const badge = data => `<span class="d-inline-flex rounded-2 p-2 badge-${data.class}">${data.label}</span>`;

    // SharePoint / Google Drive / Webhook / API tables
    // SharePoint / Google Drive / Webhook / API tables
    function initSyncLogTable(tableId, dataKey, tabId, {
        columns = [
            { data: "date_time" },
            { data: "status", render: badge },
            { data: "message" }
        ],
        scrollY = false
    } = {}) {
        $(tableId).DataTable({
            ajax: {
                url: "../data5.json",
                dataSrc: dataKey
            },
            language: {
                processing: '<div role="status"> </div>',
                emptyTable: '<p class="emptytabledata">No Records Available</p>'
            },
            scrollX: true,
            scrollY: scrollY,
            scrollCollapse: true, // ignored when scrollY is false
            columns: columns,
            order: [], // keep JSON order (newest first)
            autoWidth: false,
            lengthChange: false,
            paging: false,
            info: false,
        });

        // table is built inside a hidden tab, so re-measure the columns once the tab is shown
        $(tabId).on('shown.bs.tab', function () {
            $(tableId).DataTable().columns.adjust();
        });
    }

    // agentic integration log table
    initSyncLogTable('#integration-log-table', 'integration_log_data', '#in-agentic-tab', {
        columns: [
            { data: "date_time" },
            { data: "user_name" },
            { data: "action" },
            { data: "status", render: badge },
            { data: "details" }
        ]
    });

    initSyncLogTable('#sharepoint-log-table', 'sharepoint_log_data', '#in-sharepoint-tab', { scrollY: "32vh" });

    initSyncLogTable('#googleDrive-log-table', 'google_drive_log_data', '#in-googleDrive-tab', { scrollY: "32vh" });

    initSyncLogTable('#webhook-log-table', 'webhook_log_data', '#in-webhook-tab');

    const apiKeyColumns = [
        { data: "key_name" },
        { data: "type", render: badge },
        { data: "created_by" },
        { data: "date_created" },
        { data: "last_used" },
        {
            data: null, render: function () {
                return `
            <span role="button" tabindex="0">
                <span data-toggle="tooltip" aria-label="EDIT" data-bs-original-title="EDIT" data-bs-toggle="modal"
                    data-bs-target="#editApiKey" class="icon icon-entity-edit"></span>
            </span>`;
            }
        }
    ];

    initSyncLogTable('#api-keys-table', 'api_keys_data', '#in-api-tab', { columns: apiKeyColumns });

    initSyncLogTable('#agentic-api-keys-table', 'api_keys_data', '#in-agentic-tab', { columns: apiKeyColumns });

    initSyncLogTable('#api-log-table', 'api_log_data', '#in-api-tab', {
        columns: [
            { data: "date_time" },
            { data: "key_name" },
            { data: "type", render: badge },
            { data: "action" },
            { data: "status", render: badge },
            { data: "details" }
        ]
    });

    const tableOption = tableAccessOption("role_2", "group_entities_data");

    $("#api-scope-table").DataTable(tableOption);

    multiSelectRowCheckbox($("#api-scope-table"))

    $("#edit-api-scope-table").DataTable(tableAccessOption("role_1", "group_entities_data"));

    multiSelectRowCheckbox($("#edit-api-scope-table"));

    // the table starts hidden inside the collapse, so fix the column widths when it opens
    $("#editApiKeyPermissions").on("shown.bs.collapse", function () {
        $("#edit-api-scope-table").DataTable().columns.adjust();
    });

    function toggleIntegrationSection(input) {
        const body = $(input).closest('.integration-section').find('.integration-section-body');

        body.toggleClass('d-none', !input.checked);

        // table was hidden, so fix its column widths now that it shows
        if (input.checked) {
            body.find('table.dataTable').DataTable().columns.adjust();
        }
    }

    $('.integration-section-switch').on('change', function () {
        toggleIntegrationSection(this);
    }).each(function () {
        toggleIntegrationSection(this); // set the right state on page load
    });


});